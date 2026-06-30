import fs from 'fs';
import path from 'path';

// Target languages
const targetLanguages = ['hi', 'te', 'ta', 'ml', 'kn', 'bn', 'es', 'fr', 'ar'];

// Directories to scan
const scanDirs = [
  'src/pages',
  'src/layouts',
  'src/components',
  'src/routes'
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
  const filepath = 'src/context/generated_translations.json';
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

    const chunkSize = 3;
    for (let i = 0; i < missingKeys.length; i += chunkSize) {
      const chunk = missingKeys.slice(i, i + chunkSize);
      await Promise.all(
        chunk.map(async (text) => {
          let attempts = 3;
          while (attempts > 0) {
            try {
              const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|${lang}`);
              const data = await res.json();
              if (data?.responseData?.translatedText) {
                result[lang][text] = data.responseData.translatedText;
                console.log(`[${lang}] "${text}" -> "${result[lang][text]}"`);
                break;
              }
            } catch (e) {
              console.error(`Error translating "${text}" to ${lang}, retrying...`, e);
            }
            attempts--;
            await delay(1000);
          }
          if (!result[lang][text]) {
            result[lang][text] = text; // fallback
          }
        })
      );
      await delay(500); // Throttling delay to avoid MyMemory rate limits
    }

    fs.writeFileSync(filepath, JSON.stringify(result, null, 2));
  }

  console.log("Done! All codebase text strings pre-translated and merged.");
}

run();
