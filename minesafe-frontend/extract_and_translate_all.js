import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { languages } from './src/context/languages.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Target languages
const targetLanguages = languages.map((lang) => lang.code).filter((code) => code !== 'en');

// Directories to scan
const scanDirs = [
  path.join(__dirname, 'src/pages'),
  path.join(__dirname, 'src/layouts'),
  path.join(__dirname, 'src/components'),
  path.join(__dirname, 'src/routes')
];

// Helper to recursively list JSX files
function getFiles(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(getFiles(file));
    } else if (file.endsWith('.jsx') || file.endsWith('.js')) {
      results.push(file);
    }
  });
  return results;
}

// Helper to extract strings from JSX content
function extractStringsFromContent(content) {
  const strings = new Set();

  // 1. Text between JSX tags, ignoring tags and braces: >text<
  const tagTextRegex = />\s*([^<>{}\n\r\t]+)\s*</g;
  let match;
  while ((match = tagTextRegex.exec(content)) !== null) {
    const txt = match[1].trim();
    if (isValidText(txt)) {
      strings.add(txt);
    }
  }

  // 2. Text in placeholders: placeholder="text" or placeholder='text'
  const placeholderRegex = /placeholder\s*=\s*["']([^"']+)["']/g;
  while ((match = placeholderRegex.exec(content)) !== null) {
    const txt = match[1].trim();
    if (isValidText(txt)) {
      strings.add(txt);
    }
  }

  // 3. String literals in templates or lists
  // e.g. label: 'User Management'
  const literalRegex = /label\s*:\s*["']([^"']+)["']/g;
  while ((match = literalRegex.exec(content)) !== null) {
    const txt = match[1].trim();
    if (isValidText(txt)) {
      strings.add(txt);
    }
  }

  return Array.from(strings);
}

// Validation logic for user-facing text
function isValidText(text) {
  if (!text || text.length < 2) return false;
  // Ignore purely numbers, spaces, symbols, or dates/times
  if (/^[0-9:\-\.\s\+\/\\,\(\)]+$/.test(text)) return false;
  // Ignore fontawesome/lucide icon names or variables
  if (/^[a-zA-Z]+[0-9]*$/.test(text) && (text.startsWith('var') || text.includes('Class') || text.includes('Style'))) return false;
  // Ignore CSS or HTML units
  if (/^\d+(px|em|rem|%|vh|vw)$/.test(text)) return false;
  // Ignore email addresses
  if (text.includes('@') && text.includes('.')) return false;
  return true;
}

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const googleApiKey = process.env.MINESAFE_TRANSLATION_GOOGLE_API_KEY || '';
const googleEndpoint = process.env.MINESAFE_TRANSLATION_ENDPOINT || 'https://translation.googleapis.com/language/translate/v2';
const sourceLanguage = process.env.MINESAFE_TRANSLATION_SOURCE_LANGUAGE || 'en';
const isRetryableStatus = (status) => [429, 500, 503].includes(status);

if (!googleApiKey) {
  throw new Error('Missing MINESAFE_TRANSLATION_GOOGLE_API_KEY. Set it before running the translation generator.');
}

const buildGoogleTranslateUrl = (targetLanguage, texts) => {
  const params = new URLSearchParams({
    key: googleApiKey,
    target: targetLanguage,
    source: sourceLanguage,
    format: 'text'
  });

  texts.forEach((text) => params.append('q', text));
  return `${googleEndpoint}?${params.toString()}`;
};

async function translateTexts(targetLanguage, texts) {
  const res = await fetch(buildGoogleTranslateUrl(targetLanguage, texts), {
    method: 'POST'
  });
  const data = await res.json();

  if (!res.ok) {
    const message = data?.error?.message || `Translation request failed with status ${res.status}`;
    const error = new Error(message);
    error.status = res.status;
    throw error;
  }

  return data?.data?.translations?.map((item) => item.translatedText) || [];
}

async function run() {
  const allStrings = new Set();

  // Scan all directories
  scanDirs.forEach(dir => {
    const files = getFiles(dir);
    files.forEach(file => {
      const content = fs.readFileSync(file, 'utf8');
      const extracted = extractStringsFromContent(content);
      extracted.forEach(str => allStrings.add(str));
    });
  });

  const extractedList = Array.from(allStrings);
  console.log(`Extracted ${extractedList.length} unique English strings from codebase.`);

  // Load existing translations
  const filepath = path.join(__dirname, 'src/context/generated_translations.json');
  let result = {};
  if (fs.existsSync(filepath)) {
    result = JSON.parse(fs.readFileSync(filepath, 'utf8'));
  }

  // Translate missing strings
  for (const lang of targetLanguages) {
    result[lang] = result[lang] || {};
    console.log(`Checking and translating strings for language: ${lang}`);

    const missingKeys = extractedList.filter(key => !result[lang][key]);
    console.log(`Found ${missingKeys.length} new keys to translate to ${lang}.`);

    const chunkSize = 50;
    for (let i = 0; i < missingKeys.length; i += chunkSize) {
      const chunk = missingKeys.slice(i, i + chunkSize);
      let attempts = 3;
      while (attempts > 0) {
        try {
          const translatedTexts = await translateTexts(lang, chunk);
          translatedTexts.forEach((translatedText, index) => {
            const sourceText = chunk[index];
            if (translatedText) {
              result[lang][sourceText] = translatedText;
              console.log(`[${lang}] "${sourceText}" -> "${translatedText}"`);
            }
          });
          break;
        } catch (e) {
          if (isRetryableStatus(e.status) && attempts > 1) {
            console.error(`Retryable translation error for ${lang}, chunk starting with "${chunk[0]}":`, e.message);
            attempts--;
            await delay(1500);
            continue;
          }
          throw e;
        }
      }
      await delay(200);
    }

    fs.writeFileSync(filepath, JSON.stringify(result, null, 2));
  }

  console.log("Done! All codebase text strings pre-translated and merged.");
}

if (process.argv[1] === __filename) {
  run();
}
