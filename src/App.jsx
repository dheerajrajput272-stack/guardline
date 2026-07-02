import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldAlert, 
  MapPin, 
  Wifi, 
  WifiOff, 
  Activity, 
  ChevronRight, 
  ChevronDown, 
  User, 
  BookOpen, 
  Settings, 
  Volume2, 
  VolumeX, 
  ArrowRight,
  Flame,
  CloudLightning,
  AlertTriangle,
  FileText,
  Search,
  Maximize2,
  Minimize2,
  CheckCircle,
  Phone,
  Droplet
} from 'lucide-react';

const TRANSLATIONS = {
  en: {
    home: 'Home',
    safety: 'Safety',
    profile: 'Profile',
    sosButton: 'SOS',
    slideLabel: 'SLIDE TO TRIGGER SOS',
    longPressLabel: 'LONG PRESS TO SOS',
    online: 'Online',
    offline: 'Offline / Net Ready',
    emergencyContacts: 'Emergency Contacts',
    bloodType: 'Blood Type',
    allergies: 'Allergies',
    aadhaar: 'Aadhaar Card Number',
    saveProfile: 'Save Emergency Profile',
    profileSaved: 'Emergency profile saved locally!',
    guidesTitle: 'Offline First-Aid Guide',
    searchPlaceholder: 'Search symptom or injury...',
    steps: 'Emergency Steps:',
    secWarning: 'No internet connection, but your cellular network is active. Standard SMS will be used.',
    connecting: 'Connected to Indian Meteorological Dept (IMD) Server',
    activeAlert: 'CRISIS ALERT DETECTED',
    simulatedAlert: 'SIMULATED WEATHER ALERT',
    callLabel: 'DIALING 112 (ERSS INDIA)...',
    dispatchingLogs: [
      'Initializing GuardLine India Emergency Protocol...',
      'Acquiring GPS coordinates from local device...',
      'Location Locked: 19.0760° N, 72.8777° E (Mumbai, India)',
      'Generating high-precision Google Maps link...',
      'Sending crisis SMS to designated local guardians...',
      'SMS sent successfully! Status: Delivered.',
      'Initiating emergency call redirect to 112...',
      'Playing device warning beacon.'
    ],
    alertTitle: 'Crisis Alert',
    guideSnakebite: 'Snakebite Treatment',
    guideHeatstroke: 'Heatstroke (लू लगना) Recovery',
    guideCPR: 'Cardiopulmonary Resuscitation (CPR)',
    guideBleeding: 'Severe Bleeding Control'
  },
  hi: {
    home: 'मुख्य पृष्ठ',
    safety: 'सुरक्षा मार्गदर्शिका',
    profile: 'प्रोफ़ाइल',
    sosButton: 'एसओएस',
    slideLabel: 'एसओएस सक्रिय करने के लिए खिसकाएं',
    longPressLabel: 'एसओएस के लिए दबाकर रखें',
    online: 'ऑनलाइन',
    offline: 'ऑफ़लाइन / नेटवर्क तैयार',
    emergencyContacts: 'आपातकालीन संपर्क',
    bloodType: 'रक्त समूह',
    allergies: 'एलर्जी',
    aadhaar: 'आधार कार्ड नंबर',
    saveProfile: 'आपातकालीन प्रोफ़ाइल सहेजें',
    profileSaved: 'आपातकालीन प्रोफ़ाइल स्थानीय रूप से सहेजी गई!',
    guidesTitle: 'ऑफ़लाइन प्राथमिक चिकित्सा गाइड',
    searchPlaceholder: 'लक्षण या चोट खोजें...',
    steps: 'आपातकालीन कदम:',
    secWarning: 'इंटरनेट कनेक्शन नहीं है, लेकिन मोबाइल नेटवर्क सक्रिय है। आपातकालीन एसएमएस का उपयोग किया जाएगा।',
    connecting: 'भारतीय मौसम विभाग (IMD) सर्वर से कनेक्टेड',
    activeAlert: 'गंभीर आपदा चेतावनी प्राप्त',
    simulatedAlert: 'सिम्युलेटेड मौसम चेतावनी',
    callLabel: '112 (ERSS भारत) डायल किया जा रहा है...',
    dispatchingLogs: [
      'गार्डलाइन भारत आपातकालीन प्रोटोकॉल प्रारंभ कर रहा है...',
      'स्थानीय डिवाइस से जीपीएस (GPS) निर्देशांक प्राप्त कर रहे हैं...',
      'स्थान लॉक: 19.0760° N, 72.8777° E (मुंबई, भारत)',
      'गूगल मैप्स (Google Maps) लिंक तैयार किया जा रहा है...',
      'निर्धारित संरक्षकों को आपातकालीन एसएमएस भेजा जा रहा है...',
      'एसएमएस भेजा गया! स्थिति: डिलीवर किया गया।',
      '112 आपातकालीन सेवा पर कॉल रीडायरेक्ट शुरू की जा रही है...',
      'चेतावनी बीकन सायरन चालू कर दिया गया है।'
    ],
    alertTitle: 'संकट अलर्ट',
    guideSnakebite: 'सांप काटने का उपचार',
    guideHeatstroke: 'लू लगने (Heatstroke) पर राहत',
    guideCPR: 'कार्डियोपल्मोनरी पुनर्जीवन (CPR)',
    guideBleeding: 'गंभीर रक्तस्राव नियंत्रण'
  }
};

const FIRST_AID_GUIDES = {
  en: [
    {
      id: 'cpr',
      title: 'CPR Instructions (सीपीआर)',
      category: 'Heart Attack / Unconsciousness',
      severity: 'Critical',
      steps: [
        'Place your hands one over the other in the middle of the chest.',
        'Push hard and fast: 100 to 120 compressions per minute (depth of 2 inches).',
        'Sing "Stayin Alive" by Bee Gees for the rhythm tempo.',
        'Give 2 rescue breaths after every 30 compressions if trained.'
      ]
    },
    {
      id: 'snakebite',
      title: 'Snakebite Treatment (सर्पदंश)',
      category: 'Poison / Wildlife',
      severity: 'High',
      steps: [
        'Keep the victim calm and still. Movement spreads venom.',
        'Remove any jewelry or tight clothing before swelling starts.',
        'Do NOT cut the wound or try to suck out the venom.',
        'Bandage the area firmly but not too tight. Transport to nearest hospital immediately.'
      ]
    },
    {
      id: 'heatstroke',
      title: 'Heatstroke Care (लू लगना)',
      category: 'Extreme Weather',
      severity: 'Moderate',
      steps: [
        'Move the person to a cool, shaded area immediately.',
        'Cool them down with wet cloths, cold water spray, or fan them.',
        'Do NOT give them medicines like aspirin or paracetamol.',
        'Offer cool water to drink only if they are fully conscious.'
      ]
    },
    {
      id: 'bleeding',
      title: 'Severe Bleeding Control (रक्तस्राव)',
      category: 'Physical Injury',
      severity: 'Critical',
      steps: [
        'Apply direct pressure to the wound using a clean cloth or bandage.',
        'Keep pressure constant for at least 5 minutes without checking.',
        'If blood leaks through, add another bandage on top; do not remove the first.',
        'Elevate the injured limb above heart level if possible.'
      ]
    }
  ],
  hi: [
    {
      id: 'cpr',
      title: 'सीपीआर (CPR) निर्देश',
      category: 'दिल का दौरा / बेहोशी',
      severity: 'गंभीर',
      steps: [
        'दोनों हाथों को एक-दूसरे के ऊपर छाती के ठीक बीच में रखें।',
        'तेजी से और जोर से दबाएं: 100 से 120 कंप्रेशन प्रति मिनट (2 इंच गहराई)।',
        'यदि प्रशिक्षित हैं, तो हर 30 कंप्रेशन के बाद 2 बार मुंह से सांस (Rescue Breaths) दें।',
        'मदद आने तक कंप्रेशन चालू रखें।'
      ]
    },
    {
      id: 'snakebite',
      title: 'सांप काटने का इलाज',
      category: 'जहर / वन्यजीव',
      severity: 'उच्च',
      steps: [
        'पीड़ित को शांत रखें। हलचल करने से शरीर में जहर तेजी से फैलता है।',
        'सूजन शुरू होने से पहले कोई भी अंगूठी, गहने या तंग कपड़े उतार दें।',
        'घाव को बिल्कुल न काटें और न ही जहर चूसने की कोशिश करें।',
        'घाव के ऊपर कसकर पट्टी लपेटें और मरीज को तुरंत नजदीकी अस्पताल ले जाएं।'
      ]
    },
    {
      id: 'heatstroke',
      title: 'लू लगने (Heatstroke) पर राहत',
      category: 'अत्यधिक मौसम',
      severity: 'मध्यम',
      steps: [
        'व्यक्ति को तुरंत किसी ठंडे, छायादार स्थान पर ले जाएं।',
        'गीले कपड़े से पोंछें, ठंडा पानी छिड़कें या पंखा चलाएं।',
        'उन्हें एस्पिरिन या पैरासिटामोल जैसी दवाएं न दें।',
        'यदि व्यक्ति होश में है, तो ही उन्हें पीने के लिए ठंडा पानी दें।'
      ]
    },
    {
      id: 'bleeding',
      title: 'गंभीर रक्तस्राव नियंत्रण',
      category: 'शारीरिक चोट',
      severity: 'गंभीर',
      steps: [
        'साफ कपड़े या पट्टी से घाव पर सीधा दबाव (Direct Pressure) डालें।',
        'कम से कम 5 मिनट तक बिना हटाए लगातार दबाव बनाए रखें।',
        'यदि खून बाहर आ रहा है, तो पहली पट्टी हटाए बिना उसके ऊपर दूसरी पट्टी रखें।',
        'यदि संभव हो, तो चोटिल हिस्से को दिल के स्तर से ऊपर उठाएं।'
      ]
    }
  ]
};

const DEFAULT_PROFILE = {
  name: 'Rajesh Kumar',
  bloodType: 'O-positive',
  allergies: 'Penicillin, Dust',
  aadhaar: '5432-1098-7654',
  contactName: 'Pooja Kumar (Wife)',
  contactPhone: '+91 98765 43210'
};

function App() {
  const [lang, setLang] = useState('en');
  const [isOnline, setIsOnline] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [activeAlert, setActiveAlert] = useState(null);
  const [sosMethod, setSosMethod] = useState('slide');
  const [gpsMockName, setGpsMockName] = useState('Mumbai Suburbs');
  
  // Profile settings
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('guardline_profile_in');
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  
  // First aid search and text size
  const [searchQuery, setSearchQuery] = useState('');
  const [firstAidFontScale, setFirstAidFontScale] = useState(1); // 1 = 100%, 1.2 = 120% etc.
  const [expandedGuide, setExpandedGuide] = useState(null);

  // SOS state
  const [sosActive, setSosActive] = useState(false);
  const [sosStepIndex, setSosStepIndex] = useState(-1);
  const [sosTriggerProgress, setSosTriggerProgress] = useState(0);
  const [dispatchLogs, setDispatchLogs] = useState([]);
  const [sirenPlaying, setSirenPlaying] = useState(false);

  const slideRef = useRef(null);
  const slideContainerRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const longPressTimer = useRef(null);

  const currentT = TRANSLATIONS[lang];

  // Mock auto location lookup based on selection
  const getGpsCoords = () => {
    switch (gpsMockName) {
      case 'Delhi NCR': return '28.6139° N, 77.2090° E';
      case 'Mumbai Suburbs': return '19.0760° N, 72.8777° E';
      case 'Bengaluru': return '12.9716° N, 77.5946° E';
      case 'Coastal Odisha': return '20.2724° N, 85.8301° E';
      default: return '19.0760° N, 72.8777° E';
    }
  };

  // Sync profile to local storage
  const handleSaveProfile = (e) => {
    e.preventDefault();
    localStorage.setItem('guardline_profile_in', JSON.stringify(profile));
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
  };

  // Simulate SOS steps progression
  useEffect(() => {
    if (sosActive) {
      if (sosStepIndex < currentT.dispatchingLogs.length - 1) {
        const timer = setTimeout(() => {
          const nextIndex = sosStepIndex + 1;
          setSosStepIndex(nextIndex);
          setDispatchLogs(prev => [...prev, currentT.dispatchingLogs[nextIndex]]);
          
          // Sound trigger mock
          if (nextIndex === 7) {
            setSirenPlaying(true);
          }
          
          // Trigger browser vibration if supported
          if ('vibrate' in navigator) {
            navigator.vibrate([100, 50, 100]);
          }
        }, 1200);
        return () => clearTimeout(timer);
      }
    } else {
      setSosStepIndex(-1);
      setDispatchLogs([]);
      setSirenPlaying(false);
    }
  }, [sosActive, sosStepIndex, lang]);

  // Handle Crisis Alert simulated inputs
  const triggerCrisisAlert = (type) => {
    if (!isOnline) {
      // Offline mode ignores live fetches but allows cellular SMS
      return;
    }
    
    if (type === 'cyclone') {
      setActiveAlert({
        title: lang === 'en' ? 'IMD CYCLONE RED WARNING' : 'मौसम विभाग चक्रवात चेतावनी',
        body: lang === 'en' 
          ? 'Severe Cyclone landfall warning in Coastal Odisha within 40km. Avoid coastal routes.' 
          : 'तटीय ओडिशा में 40 किमी के भीतर गंभीर चक्रवात चेतावनी। तटीय मार्गों से बचें।',
        severity: 'red'
      });
    } else if (type === 'floods') {
      setActiveAlert({
        title: lang === 'en' ? 'HEAVY MONSOON RED ALERT' : 'भारी मानसून रेड अलर्ट',
        body: lang === 'en'
          ? 'Extremely heavy rainfall predicted in Mumbai Suburbs (>150mm). High tide warning.'
          : 'मुंबई उपनगरों में अत्यधिक भारी बारिश (>150 मिमी) का अनुमान। उच्च ज्वार (high tide) की चेतावनी।',
        severity: 'red'
      });
    } else if (type === 'earthquake') {
      setActiveAlert({
        title: lang === 'en' ? 'SEISMIC TREMOR DETECTED' : 'भूकंप के झटके महसूस',
        body: lang === 'en'
          ? 'Magnitude 5.4 tremor recorded near Delhi NCR. Aftershocks possible. Evacuate unsafe structures.'
          : 'दिल्ली एनसीआर के पास 5.4 तीव्रता के झटके दर्ज। सुरक्षित स्थानों पर जाएं।',
        severity: 'orange'
      });
    } else {
      setActiveAlert(null);
    }
  };

  // Drag SOS slide gesture logic
  const handleDragStart = (e) => {
    setIsDragging(true);
  };

  const handleDragMove = (e) => {
    if (!isDragging || !slideContainerRef.current || !slideRef.current) return;
    
    const containerWidth = slideContainerRef.current.clientWidth;
    const handleWidth = slideRef.current.clientWidth;
    const maxOffset = containerWidth - handleWidth - 8; // padding offset
    
    // Handle both touch and mouse events
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const rect = slideContainerRef.current.getBoundingClientRect();
    let currentX = clientX - rect.left - (handleWidth / 2);
    
    if (currentX < 0) currentX = 0;
    if (currentX > maxOffset) currentX = maxOffset;
    
    setDragOffset(currentX);
    
    const progress = currentX / maxOffset;
    setSosTriggerProgress(progress);
    
    if (progress >= 0.98) {
      triggerSosActivation();
      resetDrag();
    }
  };

  const resetDrag = () => {
    setIsDragging(false);
    setDragOffset(0);
    setSosTriggerProgress(0);
  };

  const triggerSosActivation = () => {
    setSosActive(true);
    if ('vibrate' in navigator) {
      navigator.vibrate([300, 100, 300, 100, 500]);
    }
  };

  // Long press SOS logic
  const handleLongPressStart = () => {
    if (sosMethod !== 'longpress') return;
    
    let currentVal = 0;
    longPressTimer.current = setInterval(() => {
      currentVal += 5;
      if (currentVal >= 100) {
        clearInterval(longPressTimer.current);
        triggerSosActivation();
        setSosTriggerProgress(0);
      } else {
        setSosTriggerProgress(currentVal / 100);
      }
    }, 80);
  };

  const handleLongPressEnd = () => {
    if (longPressTimer.current) {
      clearInterval(longPressTimer.current);
      setSosTriggerProgress(0);
    }
  };

  // Sound generator
  const audioContextRef = useRef(null);
  const oscRef = useRef(null);
  const sirenIntervalRef = useRef(null);

  useEffect(() => {
    if (sirenPlaying) {
      try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContext();
        audioContextRef.current = ctx;
        
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        
        // Volume limiter
        gain.gain.setValueAtTime(0.08, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        oscRef.current = osc;
        
        // Siren oscillation
        let high = false;
        sirenIntervalRef.current = setInterval(() => {
          high = !high;
          osc.frequency.exponentialRampToValueAtTime(high ? 880 : 440, ctx.currentTime + 0.4);
        }, 500);
      } catch (err) {
        console.warn('Audio synthesis not allowed or supported by browser', err);
      }
    } else {
      if (sirenIntervalRef.current) clearInterval(sirenIntervalRef.current);
      if (oscRef.current) {
        try { oscRef.current.stop(); } catch(e){}
      }
      if (audioContextRef.current) {
        try { audioContextRef.current.close(); } catch(e){}
      }
    }
    
    return () => {
      if (sirenIntervalRef.current) clearInterval(sirenIntervalRef.current);
      if (oscRef.current) {
        try { oscRef.current.stop(); } catch(e){}
      }
    };
  }, [sirenPlaying]);

  // Filter First Aid Guides based on Search
  const currentGuides = FIRST_AID_GUIDES[lang];
  const filteredGuides = currentGuides.filter(guide => 
    guide.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    guide.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="simulator-container">
      
      {/* CONTROL PANEL (LEFT SIDE - SIMULATING CRISIS SYSTEM / SETTINGS) */}
      <div className="simulator-controls">
        <h2 style={{ marginBottom: '20px', fontSize: '20px', fontWeight: '800', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Settings size={20} className="text-blue-500" style={{ color: 'var(--calm-blue-light)' }} />
          GuardLine India Controller
        </h2>
        
        <div className="control-section">
          {/* Mock Connection Toggle */}
          <div className="control-item">
            <div>
              <div style={{ fontWeight: '600', fontSize: '14px' }}>Network Connectivity</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Simulate zero internet signal</div>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={isOnline} 
                onChange={(e) => setIsOnline(e.target.checked)} 
              />
              <span className="slider-switch"></span>
            </label>
          </div>

          {/* SOS Trigger Selector */}
          <div className="control-item">
            <div>
              <div style={{ fontWeight: '600', fontSize: '14px' }}>SOS Trigger Gesture</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>High-Stress UI anti-accident config</div>
            </div>
            <select 
              className="form-select" 
              style={{ padding: '6px 12px', fontSize: '12px' }}
              value={sosMethod} 
              onChange={(e) => setSosMethod(e.target.value)}
            >
              <option value="slide">Swipe / Slide Slider</option>
              <option value="longpress">Long Press 2 Seconds</option>
            </select>
          </div>

          {/* GPS Coordinate Selector */}
          <div className="control-item">
            <div>
              <div style={{ fontWeight: '600', fontSize: '14px' }}>Simulate GPS Location</div>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Mocks location coordinates</div>
            </div>
            <select 
              className="form-select" 
              style={{ padding: '6px 12px', fontSize: '12px' }}
              value={gpsMockName} 
              onChange={(e) => setGpsMockName(e.target.value)}
            >
              <option value="Mumbai Suburbs">Mumbai (MH)</option>
              <option value="Delhi NCR">New Delhi (DL)</option>
              <option value="Bengaluru">Bengaluru (KA)</option>
              <option value="Coastal Odisha">Odisha (OR)</option>
            </select>
          </div>

          {/* Crisis Alerts Simulator */}
          <div style={{ marginTop: '10px' }}>
            <div style={{ fontWeight: '700', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-secondary)', marginBottom: '10px' }}>
              IMD Emergency Alerts Simulator
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              <button 
                onClick={() => triggerCrisisAlert('floods')}
                disabled={!isOnline}
                className="submit-btn" 
                style={{ padding: '8px 12px', fontSize: '11px', background: 'hsl(200, 70%, 25%)', border: '1px solid var(--calm-blue)' }}
              >
                Mumbai Monsoon Alert
              </button>
              <button 
                onClick={() => triggerCrisisAlert('cyclone')}
                disabled={!isOnline}
                className="submit-btn" 
                style={{ padding: '8px 12px', fontSize: '11px', background: 'hsl(0, 50%, 20%)', border: '1px solid var(--emergency-red)' }}
              >
                Odisha Cyclone Warning
              </button>
              <button 
                onClick={() => triggerCrisisAlert('earthquake')}
                disabled={!isOnline}
                className="submit-btn" 
                style={{ padding: '8px 12px', fontSize: '11px', background: 'hsl(35, 60%, 25%)', border: '1px solid var(--warning-amber)' }}
              >
                Delhi Seismic Tremors
              </button>
              <button 
                onClick={() => triggerCrisisAlert(null)}
                className="submit-btn" 
                style={{ padding: '8px 12px', fontSize: '11px', background: '#333', color: '#fff' }}
              >
                Clear Active Alert
              </button>
            </div>
            {!isOnline && (
              <div style={{ color: 'var(--warning-amber)', fontSize: '11px', marginTop: '6px', textAlign: 'center' }}>
                * Internet Offline - alerts cannot be received.
              </div>
            )}
          </div>

          <div style={{ marginTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px', fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            <p style={{ marginBottom: '8px' }}>
              <strong>Bilingual Architecture</strong>: Toggle language in the top-right corner of the phone frame.
            </p>
            <p>
              <strong>Crisis Direct Dialer</strong>: Mapped to <strong>112</strong>, the integrated Emergency Response Support System (ERSS) of India.
            </p>
          </div>
        </div>
      </div>

      {/* SMARTPHONE PREVIEW FRAME */}
      <div 
        className="phone-frame"
        onMouseMove={handleDragMove}
        onMouseUp={resetDrag}
        onTouchMove={handleDragMove}
        onTouchEnd={resetDrag}
      >
        <div className="phone-notch">
          <div className="notch-camera"></div>
        </div>
        
        <div className="phone-screen">
          
          {/* Status Bar */}
          <div className="status-bar">
            <span>15:14</span>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              <div className={`connection-pill ${isOnline ? 'online' : 'offline'}`}>
                <span className="pill-dot pulse"></span>
                {isOnline ? '5G' : 'SOS ONLY'}
              </div>
              {isOnline ? <Wifi size={14} /> : <WifiOff size={14} style={{ color: 'var(--warning-amber)' }} />}
            </div>
          </div>

          {/* App Header */}
          <div className="app-header">
            <span className="logo-text">GUARDLINE</span>
            <div className="language-selector">
              <button 
                className={`language-btn ${lang === 'en' ? 'active' : ''}`}
                onClick={() => setLang('en')}
              >
                EN
              </button>
              <button 
                className={`language-btn ${lang === 'hi' ? 'active' : ''}`}
                onClick={() => setLang('hi')}
              >
                हिन्दी
              </button>
            </div>
          </div>

          {/* Push Crisis Banner Notification (if active) */}
          <div className={`alert-drawer ${activeAlert ? 'visible' : ''}`}>
            <AlertTriangle className="text-red-500" style={{ color: 'var(--emergency-red)', flexShrink: 0, marginTop: '2px' }} size={24} />
            <div>
              <div style={{ fontSize: '11px', fontWeight: '800', color: 'var(--emergency-red)', letterSpacing: '0.5px' }}>
                {activeAlert?.title}
              </div>
              <div style={{ fontSize: '13px', fontWeight: '600', color: '#fff', marginTop: '2px', lineHeight: '1.4' }}>
                {activeAlert?.body}
              </div>
              <div style={{ fontSize: '9px', color: 'var(--text-muted)', marginTop: '4px', textTransform: 'uppercase' }}>
                Threat Within 50km
              </div>
            </div>
          </div>

          {/* Active Screen Rendering */}
          <div className="screen-content fade-in">
            
            {/* SCREEN 1: HOME */}
            {activeTab === 'home' && (
              <>
                {/* Weather widget */}
                <div className="weather-widget">
                  <div>
                    <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                      IMD Weather Forecast
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: '800', marginTop: '4px' }}>
                      {gpsMockName}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                      Temp: 29°C | Humidity: 85%
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <CloudLightning size={28} style={{ color: 'var(--calm-blue-light)' }} />
                    <div style={{ fontSize: '11px', fontWeight: '600', color: 'var(--safe-green)', marginTop: '4px' }}>
                      No Local Alert
                    </div>
                  </div>
                </div>

                {/* Offline Warning banner inside App */}
                {!isOnline && (
                  <div style={{ background: 'hsla(35, 90%, 55%, 0.15)', border: '1px solid var(--warning-amber)', padding: '12px', borderRadius: '12px', fontSize: '11px', color: 'var(--warning-amber)', lineHeight: '1.4' }}>
                    <strong>{currentT.offline}</strong>: {currentT.secWarning}
                  </div>
                )}

                {/* Main SOS button zone */}
                <div className="sos-container">
                  <div className="sos-button-wrapper">
                    <div className="sos-pulse-ring pulse-1"></div>
                    <div className="sos-pulse-ring pulse-2"></div>
                    
                    <button 
                      className="sos-main-btn"
                      onMouseDown={handleLongPressStart}
                      onMouseUp={handleLongPressEnd}
                      onMouseLeave={handleLongPressEnd}
                      onTouchStart={handleLongPressStart}
                      onTouchEnd={handleLongPressEnd}
                      onClick={() => {
                        if (sosMethod === 'slide') {
                          // In slide mode click reminds user to slide
                          if ('vibrate' in navigator) navigator.vibrate(50);
                        }
                      }}
                    >
                      <ShieldAlert size={56} style={{ marginBottom: '2px' }} />
                      <span className="sos-label">{currentT.sosButton}</span>
                      <span className="sos-sublabel">112 dialer</span>
                    </button>
                  </div>

                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600' }}>
                      GPS: <span style={{ color: 'var(--text-primary)' }}>{getGpsCoords()}</span>
                    </div>
                  </div>

                  {/* Anti-Accident Trigger Interface */}
                  {sosMethod === 'slide' ? (
                    <div 
                      ref={slideContainerRef}
                      className="slide-trigger-container"
                    >
                      <div 
                        className="slide-bg-fill" 
                        style={{ width: `${Math.max(52, dragOffset + 52)}px` }}
                      ></div>
                      <div 
                        ref={slideRef}
                        className="slide-handle"
                        onMouseDown={handleDragStart}
                        onTouchStart={handleDragStart}
                        style={{ transform: `translateX(${dragOffset}px)` }}
                      >
                        <ArrowRight size={20} />
                      </div>
                      <span className="slide-text">
                        {currentT.slideLabel}
                      </span>
                    </div>
                  ) : (
                    <div style={{ width: '100%', textAlign: 'center' }}>
                      <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px', overflow: 'hidden', marginBottom: '8px' }}>
                        <div style={{ width: `${sosTriggerProgress * 100}%`, height: '100%', background: 'var(--emergency-red)', transition: 'width 0.1s linear' }}></div>
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)' }}>
                        {currentT.longPressLabel}
                      </span>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* SCREEN 2: SAFETY (FIRST AID) */}
            {activeTab === 'safety' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '800' }}>{currentT.guidesTitle}</h3>
                
                {/* Search field */}
                <div className="search-container">
                  <Search size={18} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-muted)' }} />
                  <input 
                    type="text" 
                    className="search-input" 
                    placeholder={currentT.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                {/* Text scale accessibility option */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)', padding: '10px 14px', borderRadius: '10px', fontSize: '12px' }}>
                  <span style={{ fontWeight: '600', color: 'var(--text-secondary)' }}>Guide Text Size:</span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button 
                      onClick={() => setFirstAidFontScale(1)}
                      style={{ padding: '4px 8px', background: firstAidFontScale === 1 ? 'var(--calm-blue)' : '#222', border: 'none', borderRadius: '4px', color: '#fff', fontSize: '11px', cursor: 'pointer' }}
                    >
                      Normal
                    </button>
                    <button 
                      onClick={() => setFirstAidFontScale(1.2)}
                      style={{ padding: '4px 8px', background: firstAidFontScale === 1.2 ? 'var(--calm-blue)' : '#222', border: 'none', borderRadius: '4px', color: '#fff', fontSize: '11px', cursor: 'pointer' }}
                    >
                      Large
                    </button>
                    <button 
                      onClick={() => setFirstAidFontScale(1.4)}
                      style={{ padding: '4px 8px', background: firstAidFontScale === 1.4 ? 'var(--calm-blue)' : '#222', border: 'none', borderRadius: '4px', color: '#fff', fontSize: '11px', cursor: 'pointer' }}
                    >
                      Oversized
                    </button>
                  </div>
                </div>

                {/* Guides rendering list */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {filteredGuides.map(guide => (
                    <div key={guide.id} className="guide-card">
                      <div 
                        className="guide-card-header"
                        onClick={() => setExpandedGuide(expandedGuide === guide.id ? null : guide.id)}
                      >
                        <div>
                          <div style={{ fontWeight: '700', fontSize: '15px' }}>{guide.title}</div>
                          <span style={{ 
                            fontSize: '9px', 
                            padding: '2px 6px', 
                            borderRadius: '10px', 
                            background: guide.severity === 'Critical' ? 'rgba(255,0,0,0.15)' : 'rgba(255,165,0,0.15)',
                            color: guide.severity === 'Critical' ? 'var(--emergency-red)' : 'var(--warning-amber)',
                            fontWeight: '700',
                            marginTop: '4px',
                            display: 'inline-block'
                          }}>
                            {guide.category} • {guide.severity}
                          </span>
                        </div>
                        {expandedGuide === guide.id ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
                      </div>
                      
                      {expandedGuide === guide.id && (
                        <div className="guide-card-content" style={{ fontSize: `${14 * firstAidFontScale}px` }}>
                          <div style={{ fontWeight: '700', marginBottom: '8px', color: '#fff' }}>{currentT.steps}</div>
                          {guide.steps.map((step, idx) => (
                            <div key={idx} className="guide-step">
                              <span className="step-num">{idx + 1}</span>
                              <div>{step}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                  {filteredGuides.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '30px 10px', color: 'var(--text-muted)', fontSize: '13px' }}>
                      No guidelines found matching your search.
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* SCREEN 3: PROFILE */}
            {activeTab === 'profile' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: '800' }}>Emergency Profile</h3>
                
                {showSaveSuccess && (
                  <div style={{ background: 'var(--safe-green-glow)', border: '1px solid var(--safe-green)', color: 'var(--safe-green)', padding: '10px', borderRadius: '8px', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle size={16} />
                    {currentT.profileSaved}
                  </div>
                )}

                <form onSubmit={handleSaveProfile} className="profile-section">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      value={profile.name}
                      onChange={(e) => setProfile({...profile, name: e.target.value})}
                      required
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div className="form-group">
                      <label className="form-label">{currentT.bloodType}</label>
                      <select 
                        className="form-select"
                        value={profile.bloodType}
                        onChange={(e) => setProfile({...profile, bloodType: e.target.value})}
                      >
                        <option value="O-positive">O+ (O Positive)</option>
                        <option value="O-negative">O- (O Negative)</option>
                        <option value="A-positive">A+</option>
                        <option value="B-positive">B+</option>
                        <option value="AB-positive">AB+</option>
                        <option value="A-negative">A-</option>
                        <option value="B-negative">B-</option>
                        <option value="AB-negative">AB-</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">{currentT.aadhaar}</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="xxxx-xxxx-xxxx"
                        value={profile.aadhaar}
                        onChange={(e) => setProfile({...profile, aadhaar: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">{currentT.allergies}</label>
                    <input 
                      type="text" 
                      className="form-input" 
                      placeholder="e.g. Peanuts, Aspirin, None"
                      value={profile.allergies}
                      onChange={(e) => setProfile({...profile, allergies: e.target.value})}
                    />
                  </div>

                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '14px', marginTop: '4px' }}>
                    <div style={{ fontWeight: '700', fontSize: '13px', textTransform: 'uppercase', color: 'var(--calm-blue-light)', marginBottom: '12px' }}>
                      Primary Emergency Guardian
                    </div>
                    
                    <div className="form-group" style={{ marginBottom: '10px' }}>
                      <label className="form-label">Contact Name & Relation</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="e.g. Amit Kumar (Brother)"
                        value={profile.contactName}
                        onChange={(e) => setProfile({...profile, contactName: e.target.value})}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Phone Number</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        placeholder="e.g. +91 99887 76655"
                        value={profile.contactPhone}
                        onChange={(e) => setProfile({...profile, contactPhone: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <button type="submit" className="submit-btn" style={{ marginTop: '6px' }}>
                    {currentT.saveProfile}
                  </button>
                </form>
              </div>
            )}

          </div>

          {/* Bottom Navigation */}
          <div className="tab-navigation">
            <button 
              className={`tab-item ${activeTab === 'home' ? 'active-sos' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              <ShieldAlert size={20} />
              <span style={{ marginTop: '4px' }}>{currentT.home}</span>
            </button>
            
            <button 
              className={`tab-item ${activeTab === 'safety' ? 'active' : ''}`}
              onClick={() => setActiveTab('safety')}
            >
              <BookOpen size={20} />
              <span style={{ marginTop: '4px' }}>{currentT.safety}</span>
            </button>

            <button 
              className={`tab-item ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <User size={20} />
              <span style={{ marginTop: '4px' }}>{currentT.profile}</span>
            </button>
          </div>

          {/* SOS Dispatch Screens Overlay */}
          {sosActive && (
            <div className="sos-overlay">
              <div className="sos-overlay-siren">
                <ShieldAlert size={44} style={{ color: '#fff' }} />
              </div>
              
              <h2 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--emergency-red)', letterSpacing: '0.5px' }}>
                SOS ACTIVE
              </h2>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px', fontSize: '13px', background: 'rgba(255,255,255,0.06)', padding: '6px 12px', borderRadius: '12px' }}>
                <Phone size={14} style={{ color: 'var(--safe-green)' }} />
                <span style={{ fontWeight: '600' }}>{currentT.callLabel}</span>
              </div>

              {/* Console Logs of Dispatch */}
              <div className="sos-overlay-logs">
                {dispatchLogs.map((log, index) => (
                  <div key={index} style={{ opacity: index === dispatchLogs.length - 1 ? 1 : 0.6 }}>
                    &gt; {log}
                  </div>
                ))}
              </div>

              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '24px', lineHeight: '1.4' }}>
                Emergency Contacts: <strong>{profile.contactPhone} ({profile.contactName})</strong><br />
                Loc: <strong>{getGpsCoords()} ({gpsMockName})</strong>
              </div>

              <button 
                onClick={() => setSosActive(false)}
                className="cancel-sos-btn"
              >
                CANCEL EMERGENCY TRANSMISSION
              </button>
            </div>
          )}

        </div>
      </div>

    </div>
  );
}

export default App;
