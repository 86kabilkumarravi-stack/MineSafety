import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../services/api';
import generatedTranslations from './generated_translations.json';
import { languages } from './languages';

const LanguageContext = createContext(null);

const supportedLanguageCodes = new Set(languages.map((lang) => lang.code));

const baseTranslations = {
  en: {
    dashboard: "Dashboard",
    myEquipment: "My Equipment",
    safetyVideos: "Safety Videos",
    dailyChecklist: "Daily Checklist",
    reportHazard: "Report Hazard",
    sosEmergency: "SOS Emergency",
    myProfile: "My Profile",
    signOut: "Sign Out",
    adminConsole: "Admin console",
    staffConsole: "Staff console",
    workerConsole: "Worker console",
    safetyFirst: "Safety First",

    smartMineProtection: "Smart Mine Protection",
    enterApplication: "Enter Application",
    createAccount: "Create Account",
    liveTelemetry: "Live Telemetry Feed",
    systemNormal: "SYSTEM NORMAL",
    mineSafetyOperations: "Mine safety operations",
    lightMode: "Light mode",
    darkMode: "Dark mode",
    activeMiners: "Active Miners",
    atmosphericSafety: "Atmospheric Safety",
    avgTemp: "Avg Mine Temp",
    activeIncidents: "Active Incidents",
    simulatedTelemetry: "Simulated telemetry feed for local demonstration purposes.",
    emergencyBroadcaster: "Emergency Broadcaster",
    hazardMitigator: "Hazard Mitigator",
    complianceAudits: "Compliance Audits",
    liveEquipmentLogs: "Live Equipment Logs",
    login: "Login",
    signUp: "Sign Up",
    safetyOperationsConsole: "Safety operations console",
    goToDashboard: "Go to Dashboard",
    signingIn: "Signing in...",
    signingUp: "Signing up...",
    showPassword: "Show password",
    hidePassword: "Hide password",
    invalidCredentials: "Invalid credentials",
    passwordTooShort: "Password must be at least 6 characters long",
    passwordsDoNotMatch: "Passwords do not match",
    registrationSuccessfulRedirecting: "Registration successful! Redirecting to login...",
    registrationFailed: "Registration failed",
    googleSignInNotConfigured: "Google sign-in is not configured yet. Add VITE_GOOGLE_AUTH_URL after enabling Google OAuth on the backend.",
    googleSignUpNotConfigured: "Google sign-up is not configured yet. Add VITE_GOOGLE_AUTH_URL after enabling Google OAuth on the backend.",
    alreadyHaveAccountSignInHere: "Already have an account? Sign in here",
    heroDescription: "An intelligent, real-time safety companion for underground mining. Protect your shift with instant equipment audits, automated compliance checklists, live hazard logs, and site-wide emergency SOS dispatch.",
    workerFirstSafety: "WORKER-FIRST SAFETY TELEMETRY",

    failsafeDemo: "SAFETY FAILSAFE DEMO",
    zeroDelaySOS: "Zero-Delay Emergency SOS",
    sosDesc: "Underground hazards require instant, fail-safe communication. Test our interactive SOS button simulator. In the production app, clicking the SOS alerts safety officers and flags the emergency across all dashboard nodes.",
    sosBullet1: "3-Second safety hold prevents accidental triggers.",
    sosBullet2: "Auto-attaches current shift profile information.",
    sosBullet3: "Instantly overrides safety screens with emergency details.",
    sosClick: "Click button to simulate emergency",
    sosBroadcasting: "Broadcasting SOS in {seconds}s... Click to Cancel",
    sosTriggered: "🚨 SOS TRIGGERED! Alarms propagated to Supervisors.",
    sosActive: "ACTIVE",
    sosReset: "Reset",
    click: "Click",

    distressBeacon: "Emergency Distress Beacon",
    locationField: "Tunnel / Shaft Location *",
    locationPlaceholder: "e.g. Shaft 4, Level 3 East",
    situationField: "Situation Description",
    situationPlaceholder: "e.g. Trapped by rockfall / Gas alarm triggered",
    sosWarning: "Warning: Pressing this button alerts all system administrators and staff members in real-time. Use only in actual emergencies.",
    mySosLog: "My SOS Log",
    location: "Location",
    message: "Message",
    time: "Time",
    status: "Status",
    noAlerts: "No distress alerts logged",
    distressAlert: "Distress Alert"
  },
  hi: {
    dashboard: "डैशबोर्ड",
    myEquipment: "मेरे उपकरण",
    safetyVideos: "सुरक्षा वीडियो",
    dailyChecklist: "दैनिक चेकलिस्ट",
    reportHazard: "खतरे की रिपोर्ट",
    sosEmergency: "आपातकालीन एसओएस",
    myProfile: "मेरी प्रोफ़ाइल",
    signOut: "साइन आउट",
    adminConsole: "व्यवस्थापक कंसोल",
    staffConsole: "कर्मचारी कंसोल",
    workerConsole: "कर्मचारी कंसोल",
    safetyFirst: "सुरक्षा सर्वोपरि",

    smartMineProtection: "स्मार्ट खदान सुरक्षा",
    enterApplication: "एप्लिकेशन में प्रवेश करें",
    createAccount: "खाता बनाएं",
    liveTelemetry: "लाइव टेलीमेट्री फीड",
    systemNormal: "सिस्टम सामान्य",
    mineSafetyOperations: "खनन सुरक्षा संचालन",
    lightMode: "लाइट मोड",
    darkMode: "डार्क मोड",
    activeMiners: "सक्रिय खनिक",
    atmosphericSafety: "वायुमंडलीय सुरक्षा",
    avgTemp: "औसत तापमान",
    activeIncidents: "सक्रिय घटनाएं",
    simulatedTelemetry: "स्थानीय प्रदर्शन उद्देश्यों के लिए सिम्युलेटेड टेलीमेट्री फीड।",
    emergencyBroadcaster: "आपातकालीन उद्घोषक",
    hazardMitigator: "खतरा शमन",
    complianceAudits: "अनुपालन लेखापरीक्षा",
    liveEquipmentLogs: "लाइव उपकरण लॉग",
    login: "लॉगिन",
    signUp: "साइन अप",
    safetyOperationsConsole: "सुरक्षा संचालन कंसोल",
    goToDashboard: "डैशबोर्ड पर जाएं",
    signingIn: "साइन इन किया जा रहा है...",
    signingUp: "साइन अप किया जा रहा है...",
    showPassword: "पासवर्ड दिखाएँ",
    hidePassword: "पासवर्ड छिपाएँ",
    invalidCredentials: "अमान्य क्रेडेंशियल्स",
    passwordTooShort: "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए",
    passwordsDoNotMatch: "पासवर्ड मेल नहीं खाते",
    registrationSuccessfulRedirecting: "पंजीकरण सफल! लॉगिन पर भेजा जा रहा है...",
    registrationFailed: "पंजीकरण विफल",
    googleSignInNotConfigured: "Google साइन-इन अभी कॉन्फ़िगर नहीं है। बैकएंड पर Google OAuth सक्षम करने के बाद VITE_GOOGLE_AUTH_URL जोड़ें।",
    googleSignUpNotConfigured: "Google साइन-अप अभी कॉन्फ़िगर नहीं है। बैकएंड पर Google OAuth सक्षम करने के बाद VITE_GOOGLE_AUTH_URL जोड़ें।",
    alreadyHaveAccountSignInHere: "पहले से खाता है? यहाँ साइन इन करें",
    heroDescription: "भूमिगत खनन के लिए एक बुद्धिमान, वास्तविक समय सुरक्षा साथी। तत्काल उपकरण ऑडिट, स्वचालित अनुपालन चेकलिस्ट, लाइव खतरे के लॉग और साइट-व्यापी आपातकालीन एसओएस प्रेषण के साथ अपनी पाली की रक्षा करें।",
    workerFirstSafety: "कर्मचारी-प्रथम सुरक्षा टेलीमेट्री",

    failsafeDemo: "सुरक्षा फ़ेलसेफ़ डेमो",
    zeroDelaySOS: "शून्य-देरी आपातकालीन एसओएस",
    sosDesc: "भूमिगत खतरों के लिए त्वरित, सुरक्षित संचार की आवश्यकता होती है। हमारे इंटरैक्टिव एसओएस बटन सिम्युलेटर का परीक्षण करें। उत्पादन ऐप में, एसओएस पर क्लिक करने से सुरक्षा अधिकारियों को अलर्ट मिलता है और सभी डैशबोर्ड नोड्स पर आपातकाल का ध्वज फहराया जाता है।",
    sosBullet1: "3-सेकंड की सुरक्षा होल्ड आकस्मिक ट्रिगर को रोकती है।",
    sosBullet2: "वर्तमान पाली प्रोफ़ाइल जानकारी स्वतः संलग्न करता है।",
    sosBullet3: "सुरक्षा स्क्रीन को आपातकालीन विवरणों से तुरंत ओवरराइड करता है।",
    sosClick: "आपातकाल का अनुकरण करने के लिए बटन पर क्लिक करें",
    sosBroadcasting: "{seconds} सेकंड में एसओएस प्रसारित हो रहा है... रद्द करने के लिए क्लिक करें",
    sosTriggered: "🚨 एसओएस ट्रिगर हुआ! पर्यवेक्षकों को अलार्म भेजा गया।",
    sosActive: "सक्रिय",
    sosReset: "रीसेट",
    click: "क्लिक करें",

    distressBeacon: "आपातकालीन संकट बीकन",
    locationField: "सुरंग / दस्ता स्थान *",
    locationPlaceholder: "उदा. दस्ता 4, स्तर 3 पूर्व",
    situationField: "स्थिति का विवरण",
    situationPlaceholder: "उदा. चट्टान गिरने से फंसे / गैस अलार्म चालू हुआ",
    sosWarning: "चेतावनी: इस बटन को दबाने से सभी सिस्टम प्रशासक और कर्मचारी वास्तविक समय में सतर्क हो जाते हैं। केवल वास्तविक आपात स्थिति में ही उपयोग करें।",
    mySosLog: "मेरा एसओएस लॉग",
    location: "स्थान",
    message: "संदेश",
    time: "समय",
    status: "स्थिति",
    noAlerts: "कोई संकट अलर्ट लॉग नहीं किया गया",
    distressAlert: "संकट अलर्ट"
  },
  te: {
    dashboard: "డ్యాష్‌బోర్ഡ്",
    myEquipment: "నా పరికరాలు",
    safetyVideos: "భద్రతా వీడియోలు",
    dailyChecklist: "రోజువారీ చెక్‌లిస్ట్",
    reportHazard: "ప్రమాదాన్ని నివేదించండి",
    sosEmergency: "ఆపదకాల SOS",
    myProfile: "నా ప్రొఫైల్",
    signOut: "లాగ్ అవుట్",
    adminConsole: "అడ్మిన్ కన్సోల్",
    staffConsole: "స్టాఫ్ కన్సోల్",
    workerConsole: "కార్మికుల కన్సోల్",
    safetyFirst: "భద్రత ప్రథమం",

    smartMineProtection: "స్మార్ట్ గని రక్షణ",
    enterApplication: "అప్లికేషన్‌ను ప్రవేశించండి",
    createAccount: "ఖాతాను సృష్టించండి",
    liveTelemetry: "లైవ్ టెలిమెట్రీ ఫీడ్",
    systemNormal: "వ్యవస్థ సాధారణం",
    activeMiners: "క్రియాశీల కార్మికులు",
    atmosphericSafety: "వాతావరణ భద్రత",
    avgTemp: "సగటు గని ఉష్ణోగ్రత",
    activeIncidents: "క్రియాశీల సంఘటనలు",
    simulatedTelemetry: "స్థానిక ప్రదర్శన ప్రయోజనాల కోసం అనుకరణ టెలిమెట్రీ ఫీడ్.",
    emergencyBroadcaster: "అత్యవసర బ్రాడ్‌కాస్టర్",
    hazardMitigator: "ప్రమాద నివారణ",
    complianceAudits: "వర్తింపు ఆడిట్‌లు",
    liveEquipmentLogs: "లైవ్ పరికరాల లాగ్‌లు",
    login: "లాగిన్",
    signUp: "సైన్ అప్",
    heroDescription: "భూగర్భ గనుల కోసం ఒక తెలివైన, నిజ-సమయ భద్రతా తోడుగా ఉంటుంది. తక్షణ పరికరాల తనిఖీలు, స్వయంచాలక నిబంధనల చెక్‌లిస్ట్‌లు, ప్రత్యక్ష ప్రమాదాల లాగ్‌లు మరియు సైట్ అంతటా అత్యవసర SOS డిస్పాచ్‌తో మీ షిఫ్ట్‌ను రక్షించుకోండి.",
    workerFirstSafety: "కార్మికుల భద్రత టెలిమెట్రీ",

    failsafeDemo: "సేఫ్టీ ఫెయిల్ సేఫ్ డెమో",
    zeroDelaySOS: "సున్నా ఆలస్యం అత్యవసర SOS",
    sosDesc: "భూగర్భ ప్రమాదాలకు తక్షణ, సురక్షితమైన కమ్యూనికేషన్ అవసరం. మా ఇంటరాక్టివ్ SOS బటన్ సిమ్యులేటర్‌ను పరీక్షించండి. ప్రొడクション యాప్‌లో, SOSని క్లిక్ చేయడం వల్ల భద్రతా అధికారులను అప్రమత్తం చేస్తుంది మరియు అన్ని డాష్‌బోర్డ్ నోడ్‌లలో అత్యవసర పరిస్థితిని ఫ్లాగ్ చేస్తుంది.",
    sosBullet1: "3-సెకన్ల భద్రతా హోల్డ్ ప్రమాదవశాత్తూ ప్రేరేపించడాన్ని నిరోధిస్తుంది.",
    sosBullet2: "ప్రస్తుత షిఫ్ట్ ప్రొఫైల్ సమాచారాన్ని ఆటో-జత చేస్తుంది.",
    sosBullet3: "భద్రతా స్క్రీన్‌లను అత్యవసర వివరాలతో తక్షణమే భర్తీ చేస్తుంది.",
    sosClick: "అత్యవసర పరిస్థితిని అనుకరించడానికి బటన్‌ను క్లిక్ చేయండి",
    sosBroadcasting: "{seconds} సెకన్లలో SOS ప్రసారం చేయబడుతోంది... రద్దు చేయడానికి క్లిక్ చేయండి",
    sosTriggered: "🚨 SOS ట్రిగ్గర్ చేయబడింది! సూపర్‌వైజర్‌లకు అలారాలు పంపబడ్డాయి.",
    sosActive: "యాక్టివ్",
    sosReset: "రీసెట్",
    click: "క్లిక్ చేయండి",

    distressBeacon: "అత్యవసర డిస్ట్రెస్ బీకాన్",
    locationField: "టన్నెల్ / షాఫ్ట్ స్థానం *",
    locationPlaceholder: "ఉదా. షాఫ్ట్ 4, లెవెల్ 3 ఈస్ట్",
    situationField: "పరిస్థితి వివరణ",
    situationPlaceholder: "ఉదా. శిలలు పడటంతో చిక్కుకుపోవడం / గ్యాస్ అలారం మోగింది",
    sosWarning: "ஹெச்சரிக்கை: ഈ ബട്ടൺ അമർത്തുന്നത് എല്ലാ സിസ്റ്റം അഡ്മിനിസ്ട്രേറ്റർമാർക്കും ജീവനക്കാർക്കും തത്സമയം മുന്നറിയിപ്പ് നൽകുന്നു. യഥാർത്ഥ അടിയന്തിര സാഹചര്യങ്ങളിൽ മാത്രം ഉപയോഗിക്കുക.",
    mySosLog: "నా SOS లాగ్",
    location: "స్థానం",
    message: "సందేశం",
    time: "సమయం",
    status: "స్థితి",
    noAlerts: "No distress alerts logged",
    distressAlert: "Distress Alert"
  },
  ta: {
    dashboard: "டாஷ்போர்டு",
    myEquipment: "எனது உபகரணங்கள்",
    safetyVideos: "பாதுகாப்பு வீடியோக்கள்",
    dailyChecklist: "தினசரி சரிபார்ப்பு பட்டியல்",
    reportHazard: "ஆபத்தை புகாரளி",
    sosEmergency: "அவசரகால SOS",
    myProfile: "எனது சுயவிவரம்",
    signOut: "வெளியேறு",
    adminConsole: "நிர்வாகி கன்சோல்",
    staffConsole: "ஊழியர் கன்சோல்",
    workerConsole: "தொழிலாளர் கன்சோல்",
    safetyFirst: "பாதுகாப்பே முதன்மை",

    smartMineProtection: "ஸ்மார்ட் சுரங்க பாதுகாப்பு",
    enterApplication: "செயலிக்குள் நுழையவும்",
    createAccount: "கணக்கை உருவாக்கு",
    liveTelemetry: "நேரடி டெலிமெட்ரி ஊட்டம்",
    systemNormal: "முறைமை இயல்பானது",
    activeMiners: "செயலில் உள்ள சுரங்கத் தொழிலாளர்கள்",
    atmosphericSafety: "வளிமண்டல பாதுகாப்பு",
    avgTemp: "சராசரி சுரங்க வெப்பநிலை",
    activeIncidents: "செயலில் உள்ள சம்பவங்கள்",
    simulatedTelemetry: "உள்ளூர் ஆர்ப்பாட்ட நோக்கங்களுக்காக உருவகப்படுத்தப்பட்ட டெலிமெட்ரி ஊட்டம்.",
    emergencyBroadcaster: "அவசரகால ஒளிபரப்பாளர்",
    hazardMitigator: "ஆபத்து தணிப்பவர்",
    complianceAudits: "இணக்க தணிக்கைகள்",
    liveEquipmentLogs: "நேரடி உபகரணப் பதிவுகள்",
    login: "உள்நுழை",
    signUp: "பதிவு செய்க",
    heroDescription: "நிலத்தடி சுரங்கத்திற்கான அறிவார்ந்த, நிகழ்நேர பாதுகாப்பு துணை. உடனடி உபகரண தணிக்கைகள், தானியங்கி இணக்க சரிபார்ப்பு பட்டியல்கள், நேரடி ஆபத்து பதிவுகள் மற்றும் தளம் தழுவிய அவசரகால SOS அனுப்புதல் ஆகியவற்றின் மூலம் உங்கள் ஷிப்டைப் பாதுகாக்கவும்.",
    workerFirstSafety: "தொழிலாளர்-முதல் பாதுகாப்பு டெலிமெட்ரி",

    failsafeDemo: "பாதுகாப்பு தோல்வி-தடுப்பு டெமோ",
    zeroDelaySOS: "பூஜ்ஜிய தாமத அவசர SOS",
    sosDesc: "நிலத்தடி ஆபத்துகளுக்கு உடனடி, தோல்வி-தடுப்பு தொடர்பு தேவைப்படுகிறது. எங்கள் ஊடாடும் SOS பொத்தான் சிமுலேட்டரை சோதிக்கவும். தயாரிப்பு பயன்பாட்டில், SOS ஐக் கிளிக் செய்வதன் மூலம் பாதுகாப்பு அதிகாரிகளை எச்சரிப்பதுடன் அனைத்து டாஷ்போர்டு முனைகளிலும் அவசரநிலையைக் கொடியிடுகிறது.",
    sosBullet1: "3-வினாடி பாதுகாப்பு ஹோல்ட் தற்செயலான தூண்டுதலைத் தடுக்கிறது.",
    sosBullet2: "தற்போதைய ஷிப்ட் சுயவிவரத் தகவலைத் தானாக இணைக்கிறது.",
    sosBullet3: "பாதுகாப்புத் திரைகளை அவசர விவரங்களுடன் உடனடியாக மேலெழுதுகிறது.",
    sosClick: "அவசரநிலையை உருவகப்படுத்த பொத்தானைக் கிளிக் செய்யவும்",
    sosBroadcasting: "{seconds} வினாடிகளில் SOS ஒளிபரப்பப்படுகிறது... ரத்து செய்ய கிளிக் செய்யவும்",
    sosTriggered: "🚨 SOS தூண்டப்பட்டது! மேற்பார்வையாளர்களுக்கு எச்சரிக்கைகள் அனுப்பப்பட்டன.",
    sosActive: "செயலில்",
    sosReset: "மீட்டமை",
    click: "கிளிக்",

    distressBeacon: "அவசரகால அவசர எச்சரிக்கை விளக்கு",
    locationField: "சுரங்கப்பாதை / தண்டு இடம் *",
    locationPlaceholder: "எ.கா. தண்டு 4, நிலை 3 கிழக்கு",
    situationField: "சூழ்நிலை விளக்கம்",
    situationPlaceholder: "எ.கா. பாறை வீழ்ச்சியால் சிக்கியது / எரிவாயು எச்சரிக்கை தூண்டப்பட்டது",
    sosWarning: "எச்சரிக்கை: இந்த பொத்தானை அழுத்தினால் அனைத்து கணினி நிர்வாகிகள் மற்றும் ஊழியர்களுக்கும் நிகழ்நேரத்தில் எச்சரிக்கை அனுப்பப்படும். உண்மையான அவசர காலங்களில் மட்டுமே பயன்படுத்தவும்.",
    mySosLog: "எனது SOS பதிவு",
    location: "இடம்",
    message: "செய்தி",
    time: "நேரம்",
    status: "நிலை",
    noAlerts: "அவசர எச்சரிக்கைகள் எதுவும் பதிவு செய்யப்படவில்லை",
    distressAlert: "அவசர எச்சரிக்கை"
  },
  ml: {
    dashboard: "ഡാഷ്ബോർഡ്",
    myEquipment: "എന്റെ ഉപകരണങ്ങൾ",
    safetyVideos: "സുരക്ഷാ വീഡിയോകൾ",
    dailyChecklist: "ദിനചര്യ പരിശോധനാ പട്ടിക",
    reportHazard: "അപകടം റിപ്പോർട്ട് ചെയ്യുക",
    sosEmergency: "അടിയന്തിര എസ്‌.ഒ.എസ്",
    myProfile: "എന്റെ പ്രൊഫൈൽ",
    signOut: "ലോഗ് ഔട്ട് ചെയ്യുക",
    adminConsole: "അഡ്മിൻ കൺസോൾ",
    staffConsole: "സ്റ്റാഫ് കൺസോൾ",
    workerConsole: "തൊഴിലാളി കൺസോൾ",
    safetyFirst: "സുരക്ഷയ്ക്ക് മുൻഗണന",

    smartMineProtection: "സ്മാർട്ട് ഖനി സുരക്ഷ",
    enterApplication: "ആപ്ലിക്കേഷനിൽ പ്രവേശിക്കുക",
    createAccount: "അക്കൗണ്ട് സൃഷ്ടിക്കുക",
    liveTelemetry: "തത്സമയ ടെലിമെട്രി ഫീഡ്",
    systemNormal: "സിസ്റ്റം സാധാരണ നിലയിലാണ്",
    activeMiners: "സജീവ ഖനിത്തൊഴിലാളികൾ",
    atmosphericSafety: "അന്തരീക്ഷ സുരക്ഷ",
    avgTemp: "ശരാശരി ഖനി താപനില",
    activeIncidents: "സജീവ സംഭവങ്ങൾ",
    simulatedTelemetry: "പ്രാദേശിക പ്രകടന ആവശ്യങ്ങൾക്കായുള്ള സിമുലേറ്റഡ് ടെലിമെട്രി ഫീഡ്.",
    emergencyBroadcaster: "അടിയന്തിര ബ്രോഡ്കാസ്റ്റർ",
    hazardMitigator: "അപകട നിവാരണം",
    complianceAudits: "പാലിക്കൽ ഓഡിറ്റുകൾ",
    liveEquipmentLogs: "തത്സമയ ഉപകരണ ലോഗുകൾ",
    login: "ലോഗിൻ",
    signUp: "സൈൻ അപ്പ്",
    heroDescription: "ഭൂഗർഭ ഖനനത്തിനായുള്ള ഒരു ഇന്റലിജന്റ്, തത്സമയ സുരക്ഷാ കൂട്ടാളി. തൽക്ഷണ ഉപകരണ ഓഡിറ്റുകൾ, ഓട്ടോമേറ്റഡ് പാലിക്കൽ പരിശോധനാ ലിസ്റ്റുകൾ, തത്സമയ അപകട ലോഗുകൾ, സൈറ്റ് വ്യാപകമായ അടിയന്തിര എസ്‌.ഒ.എസ് ഡിസ്‌പാച്ച് എന്നിവ ഉപയോഗിച്ച് നിങ്ങളുടെ ഷിഫ്റ്റിനെ സംരക്ഷിക്കുക.",
    workerFirstSafety: "തൊഴിലാളി സുരക്ഷ ടെലിമെട്രി",

    failsafeDemo: "സുരക്ഷ ഫെയ്‌ൽസേഫ് ഡെമോ",
    zeroDelaySOS: "സീറോ-ഡിലേ അടിയന്തിര എസ്‌.ഒ.എസ്",
    sosDesc: "ഭൂഗർഭ അപകടങ്ങൾക്ക് തൽക്ഷണവും സുരക്ഷിതവുമായ ആശയവിനിമയം ആവശ്യമാണ്. ഞങ്ങളുടെ സംവേദനാത്മക എസ്‌.ഒ.എസ് ബട്ടൺ സിമുലേറ്റർ പരിശോധിക്കുക. പ്രൊഡക്ഷൻ ആപ്പിൽ, എസ്‌.ഒ.എസ് ക്ലിക്ക് ചെയ്യുന്നത് സുരക്ഷാ ഉദ്യോഗസ്ഥരെ അറിയിക്കുകയും എല്ലാ ഡാഷ്‌ബോർഡ് നോഡുകളിലും അടിയന്തിര സാഹചര്യം ഫ്ലാഗ് ചെയ്യുകയും ചെയ്യുന്നു.",
    sosBullet1: "3-സെക്കൻഡ് സുരക്ഷാ ഹോൾഡ് ആകസ്മികമായി ട്രിഗർ ചെയ്യുന്നത് തടയുന്നു.",
    sosBullet2: "നിലവിലെ ഷിഫ്റ്റ് പ്രൊഫൈൽ വിവരങ്ങൾ യാന്ത്രികമായി അറ്റാച്ചുചെയ്യുന്നു.",
    sosBullet3: "അടിയന്തിര വിശദാംശങ്ങൾ ഉപയോഗിച്ച് സുരക്ഷാ സ്ക്രീനുകളെ തൽക്ഷണം മറികടക്കുന്നു.",
    sosClick: "അടിയന്തിര സാഹചര്യം അനുകരിക്കാൻ ബട്ടണിൽ ക്ലിക്ക് ചെയ്യുക",
    sosBroadcasting: "{seconds} സെക്കൻഡിൽ എസ്‌.ഒ.എസ് സംപ്രേക്ഷണം ചെയ്യുന്നു... റദ്ദാക്കാൻ ക്ലിക്ക് ചെയ്യുക",
    sosTriggered: "🚨 എസ്‌.ഒ.എസ് ട്രിഗർ ചെയ്തു! സൂപ്പർവൈസർമാർക്ക് അലാറങ്ങൾ അയച്ചു.",
    sosActive: "സജീവം",
    sosReset: "റീസെറ്റ്",
    click: "ക്ലിക്ക് ചെയ്യുക",

    distressBeacon: "അടിയന്തിര ദുരന്ത ബീക്കൺ",
    locationField: "ടണൽ / ഷാഫ്റ്റ് സ്ഥാനം *",
    locationPlaceholder: "ഉദാഹരണത്തിന്: ഷാഫ്റ്റ് 4, ലെവൽ 3 ഈസ്റ്റ്",
    situationField: "സാഹചര്യ വിവരണം",
    situationPlaceholder: "ഉദാഹരണത്തിന്: കല്ലുവീഴ്ചയിൽ കുടുങ്ങി / വാതക അലാറം മുഴങ്ങി",
    sosWarning: "മുന്നറിയിപ്പ്: ഈ ബട്ടൺ അമർത്തുന്നത് എല്ലാ സിസ്റ്റം അഡ്മിനിസ്ട്രേറ്റർമാർക്കും ജീവനക്കാർക്കും തത്സമയം മുന്നറിയിപ്പ് നൽകുന്നു. യഥാർത്ഥ അടിയന്തിര സാഹചര്യങ്ങളിൽ മാത്രം ഉപയോഗിക്കുക.",
    mySosLog: "എന്റെ എസ്‌.ഒ.എസ് ലോഗ്",
    location: "സ്ഥലം",
    message: "സന്ദേശം",
    time: "സമയം",
    status: "സ്ഥിതി",
    noAlerts: "അടിയന്തിര അലാറങ്ങൾ ഒന്നും രേഖപ്പെടുത്തിയിട്ടില്ല",
    distressAlert: "ദുരന്ത അലാറം"
  },
  kn: {
    dashboard: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    myEquipment: "ನನ್ನ ಉಪಕರಣಗಳು",
    safetyVideos: "ಸುರಕ್ಷತಾ ವೀಡಿಯೊಗಳು",
    dailyChecklist: "ದೈನಂದಿನ ಪರಿಶೀಲನಾ ಪಟ್ಟಿ",
    reportHazard: "ಅಪಾಯದ ವರದಿ",
    sosEmergency: "ತುರ್ತು ಎಸ್‌ಒಎಸ್",
    myProfile: "ನನ್ನ ಪ್ರೊಫೈಲ್",
    signOut: "ಸೈನ್ ಔಟ್",
    adminConsole: "ಅಡ್ಮಿನ್ ಕನ್ಸೋಲ್",
    staffConsole: "ಸಿಬ್ಬಂದಿ ಕನ್ಸೋಲ್",
    workerConsole: "ಕಾರ್ಮಿಕರ ಕನ್ಸೋಲ್",
    safetyFirst: "ಸುರಕ್ಷತೆ ಮೊದಲು",

    smartMineProtection: "ಸ್ಮಾರ್ಟ್ ಗಣಿ ರಕ್ಷಣೆ",
    enterApplication: "ಅಪ್ಲಿಕೇಶನ್ ಪ್ರವೇಶಿಸಿ",
    createAccount: "ಖಾತೆ ರಚಿಸಿ",
    liveTelemetry: "ಲೈವ್ ಟೆಲಿಮೆಟ್ರಿ ಫೀಡ್",
    systemNormal: "ವ್ಯವಸ್ಥೆ ಸಾಮಾನ್ಯವಾಗಿದೆ",
    activeMiners: "ಸಕ್ರಿಯ ಗಣಿಗಾರರು",
    atmosphericSafety: "ವಾತಾವರಣದ ಸುರಕ್ಷತೆ",
    avgTemp: "ಸರಾಸರಿ ಗಣಿ ತಾಪಮಾನ",
    activeIncidents: "ಸಕ್ರಿಯ ಘಟನೆಗಳು",
    simulatedTelemetry: "ಸ್ಥಳೀಯ ಪ್ರದರ್ಶನದ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಸಿಮ್ಯುಲೇಟೆಡ್ ಟೆಲಿಮೆಟ್ರಿ ಫೀಡ್.",
    emergencyBroadcaster: "ತುರ್ತು ಪ್ರಸಾರಕ",
    hazardMitigator: "ಅಪಾಯ ನಿವಾರಕ",
    complianceAudits: "ಅನುಸರಣೆ ಲೆಕ್ಕಪರಿಶೋಧನೆಗಳು",
    liveEquipmentLogs: "ಲೈವ್ ಉಪಕರಣಗಳ ದಾಖಲೆಗಳು",
    login: "ಲಾಗಿನ್",
    signUp: "ಸೈನ್ ಅಪ್",
    heroDescription: "ಭೂಗತ ಗಣಿಗಾರಿಕೆಗಾಗಿ ಬುದ್ಧಿವಂತ, ನೈಜ-ಸಮಯದ ಸುರಕ್ಷತಾ ಒಡನಾಡಿ. ತ್ವರಿत ಉಪಕರಣ ಆಡಿಟ್‌ಗಳು, ಸ್ವಯಂಚಾಲಿತ ಅನುಸರಣೆ ಪರಿಶೀಲನಾಪಟ್ಟಿಗಳು, ಲೈವ್ ಅಪಾಯದ ದಾಖಲೆಗಳು ಮತ್ತು ಸೈಟ್‌ವೈಡ್ ತುರ್ತು ಎಸ್‌ಒಎಸ್ ರವಾನೆಯೊಂದಿಗೆ ನಿಮ್ಮ ಶಿಫ್ಟ್ ಅನ್ನು ರಕ್ಷಿಸಿ.",
    workerFirstSafety: "ಕಾರ್ಮಿಕರ ಸುರಕ್ಷತೆ ಟೆಲಿಮೆಟ್ರಿ",

    failsafeDemo: "ಸುರಕ್ಷತೆ ಫೇಲ್‌ಸೇಫ್ ಡೆಮೊ",
    zeroDelaySOS: "ಶೂನ್ಯ-ವಿಳಂಬ ತುರ್ತು ಎಸ್‌ಒಎಸ್",
    sosDesc: "ಭೂಗತ ಅಪಾಯಗಳಿಗೆ ತ್ವರಿತ, ಸುರಕ್ಷಿತ ಸಂವಹನದ ಅಗತ್ಯವಿರುತ್ತದೆ. ನಮ್ಮ ಸಂವಾದಾತ್ಮಕ ಎಸ್‌ಒಎಸ್ ಬಟನ್ ಸಿಮ್ಯುಲೇಟರ್ ಅನ್ನು ಪರೀಕ್ಷಿಸಿ. ಉತ್ಪಾದನಾ ಅಪ್ಲಿಕೇಶನ್‌ನಲ್ಲಿ, ಎಸ್‌ಒಎಸ್ ಅನ್ನು ಕ್ಲಿಕ್ ಮಾಡುವುದರಿಂದ ಸುರಕ್ಷತಾ ಅಧಿಕಾರಿಗಳನ್ನು ಎಚ್ಚರಿಸುತ್ತದೆ ಮತ್ತು ಎಲ್ಲಾ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನೋಡ್‌ಗಳಲ್ಲಿ ತುರ್ತುಸ್ಥಿತಿಯನ್ನು ಗುರುತಿಸುತ್ತದೆ.",
    sosBullet1: "3-ಸೆಕೆಂಡುಗಳ ಸುರಕ್ಷತಾ ಹೋಲ್ಡ್ ಆಕಸ್ಮಿಕ ಪ್ರಚೋದನೆಯನ್ನು ತಡೆಯುತ್ತದೆ.",
    sosBullet2: "ಪ್ರಸ್ತುत ಶಿಫ್ಟ್ ಪ್ರೊಫೈಲ್ ಮಾಹಿತಿಯನ್ನು ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಲಗತ್ತಿಸುತ್ತದೆ.",
    sosBullet3: "ಸುರಕ್ಷತಾ ಪರದೆಗಳನ್ನು ತುರ್ತು ವಿವರಗಳೊಂದಿಗೆ ತಕ್ಷಣವೇ ಭರ್ತಿ ಮಾಡುತ್ತದೆ.",
    sosClick: "ತುರ್ತು ಪರಿಸ್ಥಿತಿಯನ್ನು ಅನುಕರಿಸಲು ಬಟನ್ ಕ್ಲಿಕ್ ಮಾಡಿ",
    sosBroadcasting: "{seconds} ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಎಸ್‌ಒಎಸ್ ಪ್ರಸಾರವಾಗುತ್ತಿದೆ... ರದ್ದುಗೊಳಿಸಲು ಕ್ಲಿಕ್ ಮಾಡಿ",
    sosTriggered: "🚨 ಎಸ್‌ಒಎಸ್ ಪ್ರಚೋದಿಸಲ್ಪಟ್ಟಿದೆ! ಮೇಲ್ವಿಚಾರಕರಿಗೆ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಕಳುಹಿಸಲಾಗಿದೆ.",
    sosActive: "ಸಕ್ರಿಯ",
    sosReset: "ಮರುಹೊಂದಿಸಿ",
    click: "ಕ್ಲಿಕ್",

    distressBeacon: "ತುರ್ತು ತೊಂದರೆ ಸಿಗ್ನಲ್",
    locationField: "ಸುರಂಗ / ಶಾಫ್ಟ್ ಸ್ಥಳ *",
    locationPlaceholder: "ಉದಾ. ಶಾಫ್ಟ್ 4, ಹಂತ 3 ಪೂರ್ವ",
    situationField: "ಪರಿಸ್ಥಿತಿಯ ವಿವರಣೆ",
    situationPlaceholder: "ಉದಾ. ಬಂಡೆ ಕುಸಿತದಿಂದ ಸಿಕ್ಕಿಬಿದ್ದಿದ್ದಾರೆ / ಅನಿಲ ಎಚ್ಚರಿಕೆ ಪ್ರಚೋದಿಸಿದೆ",
    sosWarning: "ಎಚ್ಚರಿಕೆ: ಈ ಬಟನ್ ಒತ್ತುವುದರಿಂದ ಎಲ್ಲಾ ಸಿಸ್ಟಮ್ ನಿರ್ವಾಹಕರು ಮತ್ತು ಸಿಬ್ಬಂದಿಗಳಿಗೆ ನೈಜ-ಸಮಯದ ಎಚ್ಚರಿಕೆ ಹೋಗುತ್ತದೆ. ನಿಜವಾದ ತುರ್ತು ಸಂದರ್ಭಗಳಲ್ಲಿ ಮಾತ್ರ ಬಳಸಿ.",
    mySosLog: "ನನ್ನ ಎಸ್‌ಒಎಸ್ ಲಾಗ್",
    location: "ಸ್ಥಳ",
    message: "ಸಂದೇಶ",
    time: "ಸಮಯ",
    status: "ಸ್ಥಿತಿ",
    noAlerts: "ಯಾವುದೇ ತೊಂದರೆ ಎಚ್ಚರಿಕೆಗಳನ್ನು ದಾಖಲಿಸಲಾಗಿಲ್ಲ",
    distressAlert: "ತೊಂದರೆ ಎಚ್ಚರಿಕೆ"
  },
  bn: {
    dashboard: "ড্যাশবোর্ড",
    myEquipment: "আমার সরঞ্জাম",
    safetyVideos: "নিরাপত্তা ভিডিও",
    dailyChecklist: "দৈনিক চেকলিস্ট",
    reportHazard: "ঝুঁকি রিপোর্ট",
    sosEmergency: "জরুরী এসওএস",
    myProfile: "আমার প্রোফাইল",
    signOut: "লগ আউট",
    adminConsole: "অ্যাডমিন কনসোল",
    staffConsole: "স্টাফ কনসোল",
    workerConsole: "কর্মী কনসোল",
    safetyFirst: "নিরাপত্তা প্রথম",

    smartMineProtection: "স্মার্ট খনি সুরক্ষা",
    enterApplication: "অ্যাপ্লিকেশন প্রবেশ করুন",
    createAccount: "অ্যাকাউন্ট তৈরি করুন",
    liveTelemetry: "লাইভ টেলিমেট্রি ফিড",
    systemNormal: "সিস্টেম স্বাভাবিক",
    activeMiners: "সক্রিয় খনি শ্রমিক",
    atmosphericSafety: "বায়ুমণ্ডলীয় নিরাপত্তা",
    avgTemp: "গড় খনি তাপমাত্রা",
    activeIncidents: "সক্রিয় ঘটনা",
    simulatedTelemetry: "স্থানীয় প্রদর্শনের উদ্দেশ্যে সিমুলেটেড টেলিমেট্রি ফিড।",
    emergencyBroadcaster: "জরুরী সম্প্রচারক",
    hazardMitigator: "ঝুঁকি প্রশমনকারী",
    complianceAudits: "সম্মতি নিরীক্ষা",
    liveEquipmentLogs: "লাইভ সরঞ্জাম লগ",
    login: "লগইন",
    signUp: "নিবন্ধন করুন",
    heroDescription: "ভূগর্ভস্থ খনির জন্য একটি বুদ্ধিমান, রিয়েল-টাইম নিরাপত্তা সঙ্গী। তাত্ক্ষণিক সরঞ্জাম অডিট, স্বয়ংক্রিয় সম্মতি চেকলিস্ট, লাইভ বিপদ লগ এবং সাইট-ব্যাপী জরুরী এসওএস প্রেরণের সাথে আপনার শিফটকে রক্ষা করুন।",
    workerFirstSafety: "কর্মী-প্রথম নিরাপত্তা টেলিমেট্রি",

    failsafeDemo: "সেফটি ফেলসেফ ডেমো",
    zeroDelaySOS: "শূন্য-বিলম্ব জরুরী এসওএস",
    sosDesc: "ভূগর্ভস্থ বিপদের জন্য তাত্ক্ষণিক, সুরক্ষিত যোগাযোগ প্রয়োজন। আমাদের ইন্টারেক্টিভ এসওএস বোতাম সিমুলেটর পরীক্ষা করুন। উত্পাদন অ্যাপে, এসওএস-এ ক্লিক করলে নিরাপত্তা কর্মকর্তাদের সতর্ক করে এবং সমস্ত ড্যাশবোর্ড নোড জুড়ে জরুরী অবস্থা চিহ্নিত করে।",
    sosBullet1: "৩-সেকেন্ডের নিরাপত্তা হোল্ড দুর্ঘটনাজনিত ট্রিগার প্রতিরোধ করে।",
    sosBullet2: "স্বয়ংক্রিয়ভাবে বর্তমান শিফট প্রোফাইল তথ্য সংযুক্ত করে।",
    sosBullet3: "অবিলম্বে জরুরী বিবরণ সহ নিরাপত্তা পর্দা ওভাররাইড করে।",
    sosClick: "জরুরী পরিস্থিতি অনুকরণ করতে বোতামে ক্লিক করুন",
    sosBroadcasting: "{seconds} সেকেন্ডে এসওএস সম্প্রচার করা হচ্ছে... বাতিল করতে ক্লিক করুন",
    sosTriggered: "🚨 এসওএস ট্রিগার হয়েছে! সুপারভাইজারদের সতর্কবার্তা পাঠানো হয়েছে।",
    sosActive: "সক্রিয়",
    sosReset: "রিসেট",
    click: "ক্লিক",

    distressBeacon: "জরুরী বিপদ সংকেত",
    locationField: "টানেল / শ্যাফ্ট অবস্থান *",
    locationPlaceholder: "যেমন: শ্যাফ্ট ৪, লেভেল ৩ পূর্ব",
    situationField: "পরিস্থিতি বর্ণনা",
    situationPlaceholder: "যেমন: ধস নেমে আটকে পড়া / গ্যাস অ্যালার্ম ট্রিগার হওয়া",
    sosWarning: "সতর্কতা: এই বোতামটি টিপলে সমস্ত সিস্টেম প্রশাসক এবং স্টাফ সদস্যদের রিয়েল-টাইমে সতর্ক করা হবে। শুধুমাত্র প্রকৃত জরুরী পরিস্থিতিতে ব্যবহার করুন।",
    mySosLog: "আমার এসওএস লগ",
    location: "অবস্থান",
    message: "বার্তা",
    time: "সময়",
    status: "অবস্থা",
    noAlerts: "কোন বিপদ সংকেত লগ করা নেই",
    distressAlert: "বিপদ সংকেত"
  },
  es: {
    dashboard: "Tablero",
    myEquipment: "Mi Equipo",
    safetyVideos: "Videos de Seguridad",
    dailyChecklist: "Lista Diaria",
    reportHazard: "Reportar Peligro",
    sosEmergency: "Emergencia SOS",
    myProfile: "Mi Perfil",
    signOut: "Cerrar Sesión",
    adminConsole: "Consola de Administrador",
    staffConsole: "Consola de Personal",
    workerConsole: "Consola de Trabajador",
    safetyFirst: "Seguridad Primero",

    smartMineProtection: "Protección Inteligente de Minas",
    enterApplication: "Entrar a la Aplicación",
    createAccount: "Crear Cuenta",
    liveTelemetry: "Transmisión de Telemetría en Vivo",
    systemNormal: "SISTEMA NORMAL",
    activeMiners: "Mineros Activos",
    atmosphericSafety: "Seguridad Atmosférica",
    avgTemp: "Temp Promedio de Mina",
    activeIncidents: "Incidentes Activos",
    simulatedTelemetry: "Transmisión de telemetría simulada para demostración local.",
    emergencyBroadcaster: "Transmisor de Emergencia",
    hazardMitigator: "Mitigador de Peligros",
    complianceAudits: "Auditorías de Cumplimiento",
    liveEquipmentLogs: "Registros de Equipos en Vivo",
    login: "Iniciar Sesión",
    signUp: "Registrarse",
    heroDescription: "Un compañero inteligente de seguridad en tiempo real para la minería subterránea. Proteja su turno con auditorías de equipos instantáneas, listas de control automatizadas, registros de peligros y SOS de emergencia.",
    workerFirstSafety: "TELEMETRÍA DE SEGURIDAD PARA EL TRABAJADOR",

    failsafeDemo: "DEMOSTRACIÓN DE SEGURIDAD",
    zeroDelaySOS: "SOS de Emergencia Sin Retraso",
    sosDesc: "Los peligros subterráneos requieren comunicación instantánea. Pruebe nuestro simulador de botón SOS. En la aplicación real, al hacer clic en SOS se alerta a los oficiales de seguridad.",
    sosBullet1: "La retención de 3 segundos evita activaciones accidentales.",
    sosBullet2: "Adjunta automáticamente el perfil del turno actual.",
    sosBullet3: "Sobrescribe instantáneamente las pantallas con detalles de emergencia.",
    sosClick: "Haga clic en el botón para simular una emergencia",
    sosBroadcasting: "Transmitiendo SOS en {seconds}s... Haga clic para cancelar",
    sosTriggered: "🚨 ¡SOS ACTIVADO! Alarmas propagadas a los supervisores.",
    sosActive: "ACTIVO",
    sosReset: "Restablecer",
    click: "Haga clic",

    distressBeacon: "Faro de Socorro de Emergencia",
    locationField: "Ubicación del Túnel / Pozo *",
    locationPlaceholder: "ej. Pozo 4, Nivel 3 Este",
    situationField: "Descripción de la Situación",
    situationPlaceholder: "ej. Atrapado por derrumbe / Alarma de gas activada",
    sosWarning: "Advertencia: Al presionar este botón se alerta a todos los administradores en tiempo real. Use solo en emergencias reales.",
    mySosLog: "Mi Registro de SOS",
    location: "Ubicación",
    message: "Mensaje",
    time: "Hora",
    status: "Estado",
    noAlerts: "No hay alertas de socorro registradas",
    distressAlert: "Alerta de Socorro"
  },
  fr: {
    dashboard: "Tableau de Bord",
    myEquipment: "Mon Équipement",
    safetyVideos: "Vidéos de Sécurité",
    dailyChecklist: "Liste Quotidienne",
    reportHazard: "Signaler un Danger",
    sosEmergency: "Urgence SOS",
    myProfile: "Mon Profil",
    signOut: "Se Déconnecter",
    adminConsole: "Console Administrateur",
    staffConsole: "Console Personnel",
    workerConsole: "Console Ouvrier",
    safetyFirst: "Sécurité d'Abord",

    smartMineProtection: "Protection Intelligente des Mines",
    enterApplication: "Entrer dans l'Application",
    createAccount: "Créer un Compte",
    liveTelemetry: "Flux de Télémétrie en Direct",
    systemNormal: "SYSTÈME NORMAL",
    activeMiners: "Mineurs Actifs",
    atmosphericSafety: "Sécurité Atmosphérique",
    avgTemp: "Temp Moyenne de la Mine",
    activeIncidents: "Incidents Actifs",
    simulatedTelemetry: "Flux de télémétrie simulé pour démonstration locale.",
    emergencyBroadcaster: "Diffuseur d'Urgence",
    hazardMitigator: "Atténuateur de Dangers",
    complianceAudits: "Audits de Conformité",
    liveEquipmentLogs: "Registres d'Équipement en Direct",
    login: "Se Connecter",
    signUp: "S'inscrire",
    heroDescription: "Un compagnon de sécurité intelligent et en temps réel pour l'exploitation minière souterraine. Protégez votre quart de travail avec des audits instantanés, des listes de contrôle et des alertes SOS.",
    workerFirstSafety: "TÉLÉMÉTRIE DE SÉCURITÉ POUR L'OUVRIER",

    failsafeDemo: "DÉMO DE SÉCURITÉ",
    zeroDelaySOS: "SOS d'Urgence sans Délai",
    sosDesc: "Les dangers souterrains nécessitent une communication instantanée. Testez notre simulateur de bouton SOS. Dans l'application réelle, cliquer sur SOS alerte les agents de sécurité.",
    sosBullet1: "Le maintien de 3 secondes empêche les déclenchements accidentels.",
    sosBullet2: "Joint automatiquement les informations du profil de poste.",
    sosBullet3: "Remplace instantanément les écrans par les détails de l'urgence.",
    sosClick: "Cliquez sur le bouton pour simuler une urgence",
    sosBroadcasting: "Diffusion du SOS dans {seconds}s... Cliquez pour annuler",
    sosTriggered: "🚨 SOS DÉCLENCHÉ ! Alarmes propagées aux superviseurs.",
    sosActive: "ACTIF",
    sosReset: "Réinitialiser",
    click: "Cliquez",

    distressBeacon: "Balise de Détresse d'Urgence",
    locationField: "Emplacement du Tunnel / Puits *",
    locationPlaceholder: "ex. Puits 4, Niveau 3 Est",
    situationField: "Description de la Situation",
    situationPlaceholder: "ex. Coincé par un éboulement / Alarme de gaz déclenchée",
    sosWarning: "Avertissement : Appuyer sur ce bouton alerte tous les administrateurs en temps réel. À n'utiliser qu'en cas d'urgence réelle.",
    mySosLog: "Mon Journal SOS",
    location: "Emplacement",
    message: "Message",
    time: "Heure",
    status: "Statut",
    noAlerts: "Aucune alerte de détresse enregistrée",
    distressAlert: "Alerte de Détresse"
  },
  ar: {
    dashboard: "لوحة التحكم",
    myEquipment: "معداتي",
    safetyVideos: "فيديوهات السلامة",
    dailyChecklist: "قائمة الفحص اليومية",
    reportHazard: "الإبلاغ عن خطر",
    sosEmergency: "طوارئ SOS",
    myProfile: "ملفي الشخصي",
    signOut: "تسجيل الخروج",
    adminConsole: "لوحة التحكم للمسؤول",
    staffConsole: "لوحة التحكم للموظفين",
    workerConsole: "لوحة التحكم للعامل",
    safetyFirst: "السلامة أولاً",

    smartMineProtection: "حماية المناجم الذكية",
    enterApplication: "الدخول إلى التطبيق",
    createAccount: "إنشاء حساب",
    liveTelemetry: "بث القياس عن بعد المباشر",
    systemNormal: "النظام طبيعي",
    activeMiners: "عمال المناجم النشطين",
    atmosphericSafety: "السلامة الجوية",
    avgTemp: "متوسط حرارة المنجم",
    activeIncidents: "الحوادث النشطة",
    simulatedTelemetry: "بث محاكاة القياس عن بعد لأغراض العرض المحلي.",
    emergencyBroadcaster: "مذيع الطوارئ",
    hazardMitigator: "مخفف المخاطر",
    complianceAudits: "تدقيق الامتثال",
    liveEquipmentLogs: "سجلات المعدات المباشرة",
    login: "تسجيل الدخول",
    signUp: "إنشاء حساب",
    heroDescription: "رفيق أمان ذكي في الوقت الفعلي للتعدين تحت الأرض. احمِ نوبتك من خلال عمليات تدقيق المعدات الفورية وقوائم الفحص والإنذار الطارئ.",
    workerFirstSafety: "قياس السلامة للعامل أولاً",

    failsafeDemo: "عرض تجريبي للسلامة",
    zeroDelaySOS: "إنذار طوارئ بدون تأخير",
    sosDesc: "تتطلب مخاطر العمل تحت الأرض اتصالاً فورياً. اختبر محاكي زر SOS. في التطبيق الفعلي، يؤدي الضغط على SOS إلى تنبيه مسؤولي السلامة.",
    sosBullet1: "تمنع مهلة الـ 3 ثوانٍ التفعيل غير المقصود.",
    sosBullet2: "يرفق تلقائياً معلومات ملف النوبة الحالية.",
    sosBullet3: "يتجاوز الشاشات فوراً بتفاصيل حالة الطوارئ.",
    sosClick: "اضغط على الزر لمحاكاة حالة طوارئ",
    sosBroadcasting: "جاري بث إنذار SOS خلال {seconds} ثوانٍ... اضغط للإلغاء",
    sosTriggered: "🚨 تم تفعيل SOS! تم إرسال الإنذارات للمشرفين.",
    sosActive: "نشط",
    sosReset: "إعادة ضبط",
    click: "اضغط",

    distressBeacon: "منارة استغاثة الطوارئ",
    locationField: "موقع النفق / العمود *",
    locationPlaceholder: "مثال: العمود 4، المستوى 3 شرقاً",
    situationField: "وصف الحالة",
    situationPlaceholder: "مثال: محاصر بسبب انهيار صخري / تفعيل إنذار الغاز",
    sosWarning: "تحذير: يؤدي الضغط على هذا الزر إلى تنبيه جميع مسؤولي النظام والموظفين في الوقت الفعلي. استخدمه في حالات الطوارئ الحقيقية فقط.",
    mySosLog: "سجل إنذارات SOS الخاص بي",
    location: "الموقع",
    message: "الرسالة",
    time: "الوقت",
    status: "الحالة",
    noAlerts: "لا توجد إنذارات استغاثة مسجلة",
    distressAlert: "إنذار استغاثة"
  }
};

const translations = { ...baseTranslations };
Object.keys(generatedTranslations).forEach((lang) => {
  if (translations[lang]) {
    translations[lang] = {
      ...translations[lang],
      ...generatedTranslations[lang]
    };
  } else {
    translations[lang] = generatedTranslations[lang];
  }
});

const englishTranslations = translations.en;
const staticTranslatedToEnglish = new Map();

Object.entries(translations).forEach(([, dictionary]) => {
  Object.entries(dictionary).forEach(([englishKey, translatedText]) => {
    if (!staticTranslatedToEnglish.has(translatedText)) {
      staticTranslatedToEnglish.set(translatedText, englishTranslations[englishKey] || englishKey);
    }
  });
});

export const LanguageProvider = ({ children }) => {
  const location = useLocation();
  const [language, setLanguageState] = useState(() => {
    const saved = localStorage.getItem('minesafeLang');
    return saved && supportedLanguageCodes.has(saved) ? saved : 'en';
  });

  const [translationsCache, setTranslationsCache] = useState(() => {
    const saved = localStorage.getItem('minesafeTranslationsCache');
    return saved ? JSON.parse(saved) : {};
  });

  const activeTextFetches = useRef(new Set());
  const originalTextCache = useRef(new WeakMap());

  const getCachedEnglishSource = (translatedText) => {
    if (!translatedText) return null;

    for (const languageCache of Object.values(translationsCache)) {
      for (const [sourceText, translatedValue] of Object.entries(languageCache || {})) {
        if (translatedValue === translatedText) {
          return sourceText;
        }
      }
    }

    return staticTranslatedToEnglish.get(translatedText) || null;
  };

  const getOriginalEnglishText = (node) => {
    const currentText = node.nodeValue?.trim();
    if (!currentText) return null;

    return (
      originalTextCache.current.get(node) ||
      node._translatedSource ||
      getCachedEnglishSource(currentText) ||
      currentText
    );
  };

  const setLanguage = (lang) => {
    if (supportedLanguageCodes.has(lang) || lang === 'en') {
      setLanguageState(lang);
      localStorage.setItem('minesafeLang', lang);
    }
  };

  const fetchTextTranslation = async (langCode, text) => {
    const fetchKey = `${langCode}::${text}`;
    if (activeTextFetches.current.has(fetchKey)) return;
    activeTextFetches.current.add(fetchKey);

    try {
      const res = await api.post('/translate', {
        texts: [text],
        targetLanguage: langCode,
        sourceLanguage: 'en'
      });
      const translatedText = res?.data?.translations?.[0];
      if (translatedText) {
        setTranslationsCache(prev => {
          const next = {
            ...prev,
            [langCode]: {
              ...(prev[langCode] || {}),
              [text]: translatedText
            }
          };
          localStorage.setItem('minesafeTranslationsCache', JSON.stringify(next));
          return next;
        });
      }
    } catch (error) {
      console.error(`Failed to translate text node "${text}" to ${langCode}:`, error);
    } finally {
      activeTextFetches.current.delete(fetchKey);
    }
  };

  useEffect(() => {
    const isPublicRoute =
      location.pathname === '/' ||
      location.pathname.startsWith('/login') ||
      location.pathname.startsWith('/register');

    if (isPublicRoute) {
      return;
    }

    const translateNode = (node) => {
      const currentText = node.nodeValue?.trim();
      if (!currentText || currentText.length < 2) return;
      if (/^[0-9:\-\.\s]+$/.test(currentText)) return;

      const originalText = getOriginalEnglishText(node);
      if (!originalTextCache.current.has(node)) {
        originalTextCache.current.set(node, originalText);
      }

      if (node._translatedLang === language && node._translatedSource === originalText) return;

      // 1. Check direct hardcoded dictionary first (merged translations)
      const dictMatch = translations[language]?.[originalText];
      if (dictMatch) {
        node.nodeValue = dictMatch;
        node._translatedLang = language;
        node._translatedSource = originalText;
      } else {
        // 2. Check dynamic JIT cache next
        const cached = translationsCache[language]?.[originalText];
        if (cached) {
          node.nodeValue = cached;
          node._translatedLang = language;
          node._translatedSource = originalText;
        } else {
          // 3. Request dynamic JIT translation
          fetchTextTranslation(language, originalText);
        }
      }
    };

    const walkTextNodes = (root, handler) => {
      const walker = document.createTreeWalker(
        root,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: (node) => {
            const parent = node.parentElement;
            if (parent) {
              const tag = parent.tagName.toLowerCase();
              if (tag === 'script' || tag === 'style' || tag === 'option' || tag === 'code' || tag === 'textarea') {
                return NodeFilter.FILTER_REJECT;
              }
              if (parent.classList.contains('lucide') || parent.closest('.notranslate')) {
                return NodeFilter.FILTER_REJECT;
              }
            }
            return NodeFilter.FILTER_ACCEPT;
          }
        }
      );

      let node;
      while ((node = walker.nextNode())) {
        handler(node);
      }
    };

    if (language === 'en') {
      walkTextNodes(document.body, (node) => {
        const originalText = getOriginalEnglishText(node);
        if (originalText && node.nodeValue !== originalText) {
          node.nodeValue = originalText;
        }
        if (originalText) {
          originalTextCache.current.set(node, originalText);
        }
        delete node._translatedLang;
        delete node._translatedSource;
      });
      return;
    }

    walkTextNodes(document.body, (node) => {
      const originalText = getOriginalEnglishText(node);
      if (originalText && node.nodeValue !== originalText) {
        node.nodeValue = originalText;
      }
      if (originalText) {
        originalTextCache.current.set(node, originalText);
      }
      delete node._translatedLang;
      delete node._translatedSource;
    });

    const walkAndTranslate = (root) => {
      walkTextNodes(root, translateNode);
    };

    // Initial pass
    walkAndTranslate(document.body);

    const observer = new MutationObserver((mutations) => {
      observer.disconnect();

      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === Node.TEXT_NODE) {
              translateNode(node);
            } else if (node.nodeType === Node.ELEMENT_NODE) {
              walkAndTranslate(node);
            }
          });
        } else if (mutation.type === 'characterData') {
          translateNode(mutation.target);
        }
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });

    return () => observer.disconnect();
  }, [language, translationsCache, location.pathname]);

  const t = (key, variables = {}) => {
    const englishText = englishTranslations[key] || key;
    let translated = englishText;

    if (language !== 'en') {
      const dictMatch = translations[language]?.[key];
      if (dictMatch) {
        translated = dictMatch;
      } else {
        const cached = translationsCache[language]?.[englishText];
        if (cached) {
          translated = cached;
        } else {
          fetchTextTranslation(language, englishText);
        }
      }
    }

    Object.keys(variables).forEach((vKey) => {
      translated = translated.replace(`{${vKey}}`, variables[vKey]);
    });
    return translated;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, languages }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
