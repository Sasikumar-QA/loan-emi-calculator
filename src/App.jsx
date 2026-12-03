import { useEffect, useState } from 'react'
import './App.css'

const HISTORY_KEY = 'loanEmiCalculatorHistory'

const COPY = {
  en: {
    history: 'History', info: 'How EMI is calculated', chat: 'Ask EMI', topTools: 'Calculator tools', language: 'Language', home: 'Loanwise home', close: 'Close dialog', perYear: 'p.a.',
    eyebrow: 'SIMPLE LOAN PLANNING', title: 'Loan EMI Calculator',
    subtitle: 'Plan your monthly payments with a clear, reliable estimate.',
    details: 'YOUR LOAN DETAILS', detailsTitle: 'Enter your loan information',
    private: 'Calculated privately', amount: 'Loan amount', rate: 'Annual interest rate',
    tenure: 'Loan tenure', months: 'Months', amountPlaceholder: 'e.g. 25,00,000',
    ratePlaceholder: 'e.g. 8.5', tenurePlaceholder: 'e.g. 12',
    adjust: 'Adjust your details any time to compare different loan scenarios.',
    reset: 'Reset', calculate: 'Calculate EMI', benefits: 'Calculator benefits',
    benefit1: 'Clear breakdown', benefit1Text: 'See your complete repayment estimate',
    benefit2: 'Private by design', benefit2Text: 'Your loan details stay in this browser',
    benefit3: 'Compare with ease', benefit3Text: 'Keep past calculations for reference',
    footer: 'For planning purposes only. Check final terms with your lender.',
    howWorks: 'How EMI works', estimate: 'YOUR ESTIMATE', saved: 'SAVED LOCALLY',
    guide: 'PERSONAL EMI GUIDE', basics: 'THE BASICS', resultTitle: 'Your EMI breakdown',
    historyTitle: 'Calculation history', assistantTitle: 'Ask the EMI assistant',
    infoTitle: 'How EMI works', monthlyEmi: 'MONTHLY EMI', totalInterest: 'Total interest',
    totalPayment: 'Total payment', monthsSuffix: 'months',
    resultFootnote: 'Estimate based on the loan details provided. Actual amounts may vary by lender.',
    emptyHistoryTitle: 'No calculations saved yet',
    emptyHistoryText: 'Your successful EMI calculations will appear here.',
    perMonth: '/ month', loan: 'Loan', interestRate: 'Rate', tenureShort: 'Tenure',
    interest: 'Interest', clearHistory: 'Clear all history',
    assistantNote: 'A simple guided calculator. Your answers stay in this browser; no chat service or backend is used.',
    assistantWelcome: 'Hi! I can help estimate your EMI. What is the loan amount in rupees?',
    askRate: 'What is the annual interest rate? Enter 0 if there is no interest.',
    askTenure: 'How many months is the loan tenure? Enter a positive whole number.',
    invalidAmount: 'Please enter a loan amount greater than zero.',
    invalidRate: 'Please enter a valid interest rate that is zero or higher.',
    invalidTenure: 'Please enter a positive whole number of months.',
    tooLargeAssistant: 'Those values are too large to calculate. Please start again with smaller values.',
    assistantResult: (emi, interest, payment) => `Your estimated monthly EMI is ${emi}. Total interest is ${interest} and total payment is ${payment}.`,
    yourAnswer: 'Your answer', send: 'Send', amountInRupees: 'Loan amount in ₹',
    ratePercent: 'Annual interest rate (%)', tenureWhole: 'Tenure in whole months',
    viewBreakdown: 'View full EMI breakdown', formulaIntro: 'An Equated Monthly Instalment (EMI) is the fixed amount you pay each month to repay a loan over its tenure.',
    formulaLabel: 'STANDARD EMI FORMULA', principal: 'Principal loan amount',
    monthlyRate: 'Monthly interest rate (annual rate / 12 / 100)',
    tenureDefinition: 'Loan tenure in months', monthlyExplain: 'Monthly EMI is calculated using the formula above. At 0% interest, it is the principal divided by the number of months.',
    totalPaymentExplain: 'Total payment = Monthly EMI × number of months.',
    totalInterestExplain: 'Total interest = Total payment − principal.',
    example: 'Example',
    exampleText: 'A ₹1,00,000 loan at 12% annual interest for 12 months has an estimated EMI of ₹8,884.88, total interest of ₹6,618.55 and total payment of ₹1,06,618.55.',
    errorAmountEmpty: 'Please enter a loan amount.',
    errorAmountInvalid: 'Loan amount must be greater than zero.',
    errorRateEmpty: 'Please enter an annual interest rate.',
    errorRateInvalid: 'Interest rate must not be negative.',
    errorTenureEmpty: 'Please enter the loan tenure in months.',
    errorTenureInvalid: 'Tenure must be a positive whole number of months.',
    errorLarge: 'These values are too large to calculate. Please enter smaller values.',
    historyLoadError: 'Calculation history could not be loaded from this browser.',
    historySaveError: 'History could not be saved. Check your browser storage settings.'
  },
  ta: {
    history: 'வரலாறு', info: 'EMI கணக்கிடும் முறை', chat: 'EMI உதவி', topTools: 'கணிப்பான் கருவிகள்', language: 'மொழி', home: 'Loanwise முகப்பு', close: 'மூடு', perYear: 'ஆண்டுக்கு',
    eyebrow: 'எளிய கடன் திட்டமிடல்', title: 'கடன் EMI கணிப்பான்',
    subtitle: 'உங்கள் மாதத் தவணையை தெளிவாகவும் நம்பகமாகவும் கணக்கிடுங்கள்.',
    details: 'கடன் விவரங்கள்', detailsTitle: 'கடன் தகவல்களை உள்ளிடுங்கள்',
    private: 'உங்கள் சாதனத்தில் மட்டும் கணக்கிடப்படும்', amount: 'கடன் தொகை',
    rate: 'ஆண்டு வட்டி விகிதம்', tenure: 'கடன் காலம்', months: 'மாதங்கள்',
    amountPlaceholder: 'எ.கா. 25,00,000', ratePlaceholder: 'எ.கா. 8.5',
    tenurePlaceholder: 'எ.கா. 12',
    adjust: 'வேறு கடன் கணக்கீடுகளுடன் ஒப்பிட விவரங்களை மாற்றலாம்.',
    reset: 'மீட்டமை', calculate: 'EMI கணக்கிடு', benefits: 'கணிப்பானின் சிறப்புகள்',
    benefit1: 'தெளிவான விவரம்', benefit1Text: 'முழு திருப்பிச் செலுத்தும் தொகையைப் பாருங்கள்',
    benefit2: 'தனியுரிமை பாதுகாப்பு', benefit2Text: 'உங்கள் கடன் விவரங்கள் இந்த உலாவியிலேயே இருக்கும்',
    benefit3: 'எளிதாக ஒப்பிடுங்கள்', benefit3Text: 'முந்தைய கணக்கீடுகளைப் பார்க்க சேமிக்கவும்',
    footer: 'இது திட்டமிடலுக்கான மதிப்பீடு. இறுதி விதிகளை கடன் வழங்குநரிடம் உறுதிப்படுத்தவும்.',
    howWorks: 'EMI கணக்கீடு', estimate: 'உங்கள் மதிப்பீடு', saved: 'உள்ளூரில் சேமிக்கப்பட்டது',
    guide: 'தனிப்பட்ட EMI வழிகாட்டி', basics: 'அடிப்படை விளக்கம்',
    resultTitle: 'உங்கள் EMI விவரம்', historyTitle: 'கணக்கீட்டு வரலாறு',
    assistantTitle: 'EMI உதவியாளர்', infoTitle: 'EMI எவ்வாறு கணக்கிடப்படுகிறது',
    monthlyEmi: 'மாத EMI', totalInterest: 'மொத்த வட்டி',
    totalPayment: 'மொத்த செலுத்த வேண்டியது', monthsSuffix: 'மாதங்களுக்கு',
    resultFootnote: 'நீங்கள் வழங்கிய விவரங்களின் அடிப்படையிலான மதிப்பீடு. உண்மையான தொகை கடன் வழங்குநரைப் பொறுத்து மாறலாம்.',
    emptyHistoryTitle: 'கணக்கீடுகள் எதுவும் சேமிக்கப்படவில்லை',
    emptyHistoryText: 'நீங்கள் கணக்கிடும் EMI-கள் இங்கே தோன்றும்.',
    perMonth: '/ மாதம்', loan: 'கடன்', interestRate: 'வட்டி', tenureShort: 'காலம்',
    interest: 'வட்டி', clearHistory: 'வரலாற்றை முழுவதும் நீக்கு',
    assistantNote: 'இது வழிகாட்டும் கணிப்பான். உங்கள் பதில்கள் இந்த உலாவியிலேயே இருக்கும்; வெளிப்புற சேவையோ backend-ஓ பயன்படுத்தப்படாது.',
    assistantWelcome: 'வணக்கம்! EMI கணக்கிட உதவுகிறேன். கடன் தொகையை ரூபாயில் உள்ளிடுங்கள்.',
    askRate: 'ஆண்டு வட்டி விகிதம் என்ன? வட்டி இல்லையெனில் 0 என உள்ளிடுங்கள்.',
    askTenure: 'கடன் காலம் எத்தனை மாதங்கள்? முழு எண்ணாக உள்ளிடுங்கள்.',
    invalidAmount: 'கடன் தொகை பூஜ்ஜியத்தை விட அதிகமாக இருக்க வேண்டும்.',
    invalidRate: 'வட்டி விகிதம் 0 அல்லது அதற்கு மேல் இருக்க வேண்டும்.',
    invalidTenure: 'கடன் காலம் நேர்மறையான முழு மாத எண்ணாக இருக்க வேண்டும்.',
    tooLargeAssistant: 'இந்த மதிப்புகள் கணக்கிட முடியாத அளவு பெரியவை. குறைந்த மதிப்புகளுடன் மீண்டும் தொடங்குங்கள்.',
    assistantResult: (emi, interest, payment) => `உங்கள் மாத EMI ${emi}. மொத்த வட்டி ${interest}; மொத்தம் செலுத்த வேண்டியது ${payment}.`,
    yourAnswer: 'உங்கள் பதில்', send: 'அனுப்பு', amountInRupees: 'கடன் தொகை ₹',
    ratePercent: 'ஆண்டு வட்டி (%)', tenureWhole: 'காலம் முழு மாதங்களில்',
    viewBreakdown: 'முழு EMI விவரத்தைப் பார்',
    formulaIntro: 'சமமான மாதத் தவணை (EMI) என்பது கடன் காலம் முழுவதும் ஒவ்வொரு மாதமும் செலுத்தும் நிலையான தொகையாகும்.',
    formulaLabel: 'EMI சூத்திரம்', principal: 'அசல் கடன் தொகை',
    monthlyRate: 'மாத வட்டி விகிதம் (ஆண்டு வட்டி / 12 / 100)',
    tenureDefinition: 'கடன் காலம் மாதங்களில்',
    monthlyExplain: 'மேலுள்ள சூத்திரம் மூலம் மாத EMI கணக்கிடப்படுகிறது. 0% வட்டியில், அசல் தொகையை மாதங்களின் எண்ணிக்கையால் வகுக்க வேண்டும்.',
    totalPaymentExplain: 'மொத்த செலுத்தும் தொகை = மாத EMI × மாதங்களின் எண்ணிக்கை.',
    totalInterestExplain: 'மொத்த வட்டி = மொத்த செலுத்தும் தொகை − அசல்.',
    example: 'எடுத்துக்காட்டு',
    exampleText: '₹1,00,000 கடன், 12% ஆண்டு வட்டி, 12 மாத காலத்திற்கு: EMI ₹8,884.88; மொத்த வட்டி ₹6,618.55; மொத்த செலுத்தும் தொகை ₹1,06,618.55.',
    errorAmountEmpty: 'கடன் தொகையை உள்ளிடுங்கள்.',
    errorAmountInvalid: 'கடன் தொகை பூஜ்ஜியத்தை விட அதிகமாக இருக்க வேண்டும்.',
    errorRateEmpty: 'ஆண்டு வட்டி விகிதத்தை உள்ளிடுங்கள்.',
    errorRateInvalid: 'வட்டி விகிதம் எதிர்மறையாக இருக்கக்கூடாது.',
    errorTenureEmpty: 'கடன் காலத்தை மாதங்களில் உள்ளிடுங்கள்.',
    errorTenureInvalid: 'கடன் காலம் நேர்மறையான முழு மாத எண்ணாக இருக்க வேண்டும்.',
    errorLarge: 'இந்த மதிப்புகள் மிகப் பெரியவை. குறைந்த மதிப்புகளை உள்ளிடுங்கள்.',
    historyLoadError: 'இந்த உலாவியிலிருந்து கணக்கீட்டு வரலாற்றை ஏற்ற முடியவில்லை.',
    historySaveError: 'வரலாற்றைச் சேமிக்க முடியவில்லை. உலாவி சேமிப்பு அமைப்புகளைச் சரிபார்க்கவும்.'
  },
  hi: {
    history: 'इतिहास', info: 'EMI की गणना कैसे होती है', chat: 'EMI सहायता', topTools: 'कैलकुलेटर टूल', language: 'भाषा', home: 'Loanwise होम', close: 'बंद करें', perYear: 'प्रति वर्ष',
    eyebrow: 'आसान ऋण योजना', title: 'लोन EMI कैलकुलेटर',
    subtitle: 'अपनी मासिक किस्त का स्पष्ट और भरोसेमंद अनुमान पाएँ।',
    details: 'आपके लोन का विवरण', detailsTitle: 'लोन की जानकारी भरें',
    private: 'गणना आपके डिवाइस पर', amount: 'लोन राशि',
    rate: 'वार्षिक ब्याज दर', tenure: 'लोन अवधि', months: 'महीने',
    amountPlaceholder: 'जैसे 25,00,000', ratePlaceholder: 'जैसे 8.5',
    tenurePlaceholder: 'जैसे 12',
    adjust: 'अलग-अलग लोन विकल्पों की तुलना के लिए विवरण बदलें।',
    reset: 'रीसेट', calculate: 'EMI की गणना करें', benefits: 'कैलकुलेटर की खूबियाँ',
    benefit1: 'स्पष्ट विवरण', benefit1Text: 'भुगतान का पूरा अनुमान देखें',
    benefit2: 'आपकी निजता सुरक्षित', benefit2Text: 'लोन का विवरण इसी ब्राउज़र में रहता है',
    benefit3: 'आसानी से तुलना करें', benefit3Text: 'पुरानी गणनाएँ संदर्भ के लिए रखें',
    footer: 'यह केवल योजना हेतु अनुमान है। अंतिम शर्तें अपने ऋणदाता से जाँचें।',
    howWorks: 'EMI कैसे काम करती है', estimate: 'आपका अनुमान',
    saved: 'डिवाइस में सुरक्षित', guide: 'व्यक्तिगत EMI मार्गदर्शक',
    basics: 'मूल जानकारी', resultTitle: 'आपकी EMI का विवरण',
    historyTitle: 'गणना इतिहास', assistantTitle: 'EMI सहायक',
    infoTitle: 'EMI की गणना कैसे होती है', monthlyEmi: 'मासिक EMI',
    totalInterest: 'कुल ब्याज', totalPayment: 'कुल भुगतान',
    monthsSuffix: 'महीनों के लिए',
    resultFootnote: 'दिए गए विवरण के आधार पर अनुमान। वास्तविक राशि ऋणदाता के अनुसार बदल सकती है।',
    emptyHistoryTitle: 'अभी कोई गणना सेव नहीं है',
    emptyHistoryText: 'आपकी सफल EMI गणनाएँ यहाँ दिखाई देंगी।',
    perMonth: '/ माह', loan: 'लोन', interestRate: 'दर', tenureShort: 'अवधि',
    interest: 'ब्याज', clearHistory: 'पूरा इतिहास मिटाएँ',
    assistantNote: 'यह एक सरल मार्गदर्शक कैलकुलेटर है। आपके जवाब इसी ब्राउज़र में रहते हैं; कोई बाहरी चैट सेवा या backend नहीं है।',
    assistantWelcome: 'नमस्ते! मैं EMI का अनुमान लगाने में मदद करूँगा। लोन राशि रुपये में बताएँ।',
    askRate: 'वार्षिक ब्याज दर क्या है? ब्याज नहीं है तो 0 लिखें।',
    askTenure: 'लोन की अवधि कितने महीने है? सकारात्मक पूर्ण संख्या लिखें।',
    invalidAmount: 'लोन राशि शून्य से अधिक होनी चाहिए।',
    invalidRate: 'ब्याज दर शून्य या उससे अधिक होनी चाहिए।',
    invalidTenure: 'अवधि महीनों की सकारात्मक पूर्ण संख्या होनी चाहिए।',
    tooLargeAssistant: 'ये मान गणना के लिए बहुत बड़े हैं। छोटे मानों के साथ फिर से शुरू करें।',
    assistantResult: (emi, interest, payment) => `आपकी अनुमानित मासिक EMI ${emi} है। कुल ब्याज ${interest} और कुल भुगतान ${payment} है।`,
    yourAnswer: 'आपका जवाब', send: 'भेजें', amountInRupees: 'लोन राशि ₹',
    ratePercent: 'वार्षिक ब्याज दर (%)', tenureWhole: 'पूरे महीनों में अवधि',
    viewBreakdown: 'पूरा EMI विवरण देखें',
    formulaIntro: 'समान मासिक किस्त (EMI) वह निश्चित राशि है जो आप लोन अवधि के दौरान हर महीने चुकाते हैं।',
    formulaLabel: 'EMI का मानक सूत्र', principal: 'मूल लोन राशि',
    monthlyRate: 'मासिक ब्याज दर (वार्षिक दर / 12 / 100)',
    tenureDefinition: 'लोन अवधि महीनों में',
    monthlyExplain: 'मासिक EMI ऊपर दिए सूत्र से निकाली जाती है। 0% ब्याज पर मूल राशि को महीनों की संख्या से बाँटें।',
    totalPaymentExplain: 'कुल भुगतान = मासिक EMI × महीनों की संख्या।',
    totalInterestExplain: 'कुल ब्याज = कुल भुगतान − मूल राशि।',
    example: 'उदाहरण',
    exampleText: '₹1,00,000 के लोन पर 12% वार्षिक ब्याज और 12 महीनों के लिए अनुमानित EMI ₹8,884.88, कुल ब्याज ₹6,618.55 और कुल भुगतान ₹1,06,618.55 है।',
    errorAmountEmpty: 'कृपया लोन राशि भरें।',
    errorAmountInvalid: 'लोन राशि शून्य से अधिक होनी चाहिए।',
    errorRateEmpty: 'कृपया वार्षिक ब्याज दर भरें।',
    errorRateInvalid: 'ब्याज दर ऋणात्मक नहीं हो सकती।',
    errorTenureEmpty: 'कृपया लोन अवधि महीनों में भरें।',
    errorTenureInvalid: 'अवधि महीनों की सकारात्मक पूर्ण संख्या होनी चाहिए।',
    errorLarge: 'ये मान बहुत बड़े हैं। कृपया छोटे मान भरें।',
    historyLoadError: 'इस ब्राउज़र से गणना इतिहास लोड नहीं हो सका।',
    historySaveError: 'इतिहास सेव नहीं हो सका। ब्राउज़र स्टोरेज सेटिंग जाँचें।'
  }
}

function getLoanCalculation(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100
  let emi

  if (monthlyRate === 0) {
    emi = principal / months
  } else {
    const growth = Math.pow(1 + monthlyRate, months)
    emi = (principal * monthlyRate * growth) / (growth - 1)
  }

  const totalPayment = emi * months
  const totalInterest = totalPayment - principal

  if (
    !Number.isFinite(emi) ||
    !Number.isFinite(totalPayment) ||
    !Number.isFinite(totalInterest)
  ) {
    return null
  }

  return {
    emi,
    totalInterest: Math.max(0, totalInterest),
    totalPayment
  }
}

function InfoIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  )
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H6l-3 2v-6a7.5 7.5 0 1 1 17-3.5Z" />
      <path d="M8 11h.01M12 11h.01M16 11h.01" />
    </svg>
  )
}

function App() {
  const [language, setLanguage] = useState('en')
  const [amount, setAmount] = useState('')
  const [rate, setRate] = useState('')
  const [tenure, setTenure] = useState('')
  const [error, setError] = useState('')
  const [activeModal, setActiveModal] = useState(null)
  const [result, setResult] = useState(null)
  const [history, setHistory] = useState([])
  const [historyLoaded, setHistoryLoaded] = useState(false)
  const [historyError, setHistoryError] = useState('')
  const [assistantStep, setAssistantStep] = useState('amount')
  const [assistantInput, setAssistantInput] = useState('')
  const [assistantData, setAssistantData] = useState({ amount: '', rate: '', tenure: '' })
  const [assistantMessages, setAssistantMessages] = useState([])
  const text = COPY[language]
  const translate = (key) => text[key]
  const locale = language === 'ta' ? 'ta-IN' : language === 'hi' ? 'hi-IN' : 'en-IN'

  useEffect(() => {
    document.documentElement.lang = locale
    document.title = `${COPY[language].title} | Loanwise`
  }, [language, locale])
  useEffect(() => {
    try {
      const savedHistory = window.localStorage.getItem(HISTORY_KEY)
      if (savedHistory) {
        const parsedHistory = JSON.parse(savedHistory)
        if (Array.isArray(parsedHistory)) {
          setHistory(parsedHistory)
        }
      }
    } catch {
      setHistoryError('historyLoadError')
    } finally {
      setHistoryLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (!historyLoaded) return

    try {
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
      setHistoryError('')
    } catch {
      setHistoryError('historySaveError')
    }
  }, [history, historyLoaded])

  useEffect(() => {
    if (!activeModal) return undefined

    const previousBodyOverflow = document.body.style.overflow
    const previousDocumentOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActiveModal(null)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousBodyOverflow
      document.documentElement.style.overflow = previousDocumentOverflow
    }
  }, [activeModal])

  const formatCurrency = (value) =>
    new Intl.NumberFormat(locale, {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2
    }).format(value)

  const calculateEMI = (event) => {
    event.preventDefault()
    setError('')
    setResult(null)
    setActiveModal(null)

    const principal = Number(amount)
    const annualRate = Number(rate)
    const months = Number(tenure)

    if (amount.trim() === '') {
      setError('errorAmountEmpty')
      return
    }
    if (!Number.isFinite(principal) || principal <= 0) {
      setError('errorAmountInvalid')
      return
    }
    if (rate.trim() === '') {
      setError('errorRateEmpty')
      return
    }
    if (!Number.isFinite(annualRate) || annualRate < 0) {
      setError('errorRateInvalid')
      return
    }
    if (tenure.trim() === '') {
      setError('errorTenureEmpty')
      return
    }
    if (!Number.isInteger(months) || months <= 0) {
      setError('errorTenureInvalid')
      return
    }

    const calculation = getLoanCalculation(principal, annualRate, months)
    if (!calculation) {
      setError('errorLarge')
      return
    }

    const savedCalculation = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      amount: principal,
      rate: annualRate,
      tenure: months,
      ...calculation,
      calculatedAt: new Date().toISOString()
    }

    setResult(savedCalculation)
    setHistory((previousHistory) => [savedCalculation, ...previousHistory])
    setActiveModal('result')
  }

  const resetCalculator = () => {
    setAmount('')
    setRate('')
    setTenure('')
    setError('')
  }

  const deleteHistoryItem = (id) => {
    setHistory((previousHistory) => previousHistory.filter((item) => item.id !== id))
  }

  const openAssistant = () => {
    setAssistantStep('amount')
    setAssistantInput('')
    setAssistantData({ amount: '', rate: '', tenure: '' })
    setAssistantMessages([
      { sender: 'assistant', key: 'assistantWelcome' }
    ])
    setActiveModal('assistant')
  }

  const submitAssistantMessage = (event) => {
    event.preventDefault()
    const answer = assistantInput.trim()
    if (!answer) return

    const numericAnswer = Number(answer)
    const messages = [...assistantMessages, { sender: 'user', text: answer }]
    let nextQuestion = null
    let nextStep = assistantStep

    if (assistantStep === 'amount') {
      if (!Number.isFinite(numericAnswer) || numericAnswer <= 0) {
        nextQuestion = { key: 'invalidAmount' }
      } else {
        setAssistantData((previous) => ({ ...previous, amount: answer }))
        nextStep = 'rate'
        nextQuestion = { key: 'askRate' }
      }
    } else if (assistantStep === 'rate') {
      if (!Number.isFinite(numericAnswer) || numericAnswer < 0) {
        nextQuestion = { key: 'invalidRate' }
      } else {
        setAssistantData((previous) => ({ ...previous, rate: answer }))
        nextStep = 'tenure'
        nextQuestion = { key: 'askTenure' }
      }
    } else if (assistantStep === 'tenure') {
      if (!Number.isInteger(numericAnswer) || numericAnswer <= 0) {
        nextQuestion = { key: 'invalidTenure' }
      } else {
        const principal = Number(assistantData.amount)
        const annualRate = Number(assistantData.rate)
        const calculation = getLoanCalculation(principal, annualRate, numericAnswer)

        if (!calculation) {
          nextQuestion = { key: 'tooLargeAssistant' }
          nextStep = 'amount'
          setAssistantData({ amount: '', rate: '', tenure: '' })
        } else {
          const savedCalculation = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            amount: principal,
            rate: annualRate,
            tenure: numericAnswer,
            ...calculation,
            calculatedAt: new Date().toISOString()
          }
          setResult(savedCalculation)
          setHistory((previousHistory) => [savedCalculation, ...previousHistory])
          nextStep = 'done'
          nextQuestion = {
            key: 'assistantResult',
            params: [
              calculation.emi,
              calculation.totalInterest,
              calculation.totalPayment
            ]
          }
        }
      }
    }

    setAssistantMessages([...messages, { sender: 'assistant', ...nextQuestion }])
    setAssistantStep(nextStep)
    setAssistantInput('')
  }

  const closeModal = () => setActiveModal(null)

  return (
    <main
      className="app-shell"
      lang={language === 'ta' ? 'ta-IN' : language === 'hi' ? 'hi-IN' : 'en-IN'}
      translate="yes"
    >
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <div className="page-content">
        <header className="topbar">
          <a className="brand" href="#home" aria-label={translate('home')}>
            <span className="brand-mark">₹</span>
            <span>Loanwise</span>
          </a>
          <nav className="top-actions" aria-label={translate('topTools')}>
            <button className="utility-button" type="button" onClick={() => setActiveModal('history')}>
              <span className="button-icon history-icon" aria-hidden="true">↺</span>
              <span>{translate('history')}</span>
            </button>
            <button
              className="info-button top-info-button"
              type="button"
              aria-label={translate('info')}
              title={translate('info')}
              onClick={() => setActiveModal('info')}
            >
              <InfoIcon />
            </button>
            <label className="language-picker">
              <span className="language-symbol" aria-hidden="true">文</span>
              <span className="visually-hidden">{translate('language')}</span>
              <select className="language-select" value={language} onChange={(event) => setLanguage(event.target.value)} aria-label={translate('language')}>
                <option value="en">English</option>
                <option value="ta">தமிழ்</option>
                <option value="hi">हिन्दी</option>
              </select>
            </label>
          </nav>
        </header>

        <section className="intro" id="home">
          <div className="eyebrow"><span /> {translate('eyebrow')}</div>
          <div className="title-row">
            <h1>{translate('title')}</h1>
          </div>
          <p>{translate('subtitle')}</p>
        </section>

        <section className="calculator-card" aria-label={translate('title')}>
          <div className="card-heading">
            <div>
              <span className="section-kicker">{translate('details')}</span>
              <h2>{translate('detailsTitle')}</h2>
            </div>
            <span className="secure-note"><span className="secure-dot" /> {translate('private')}</span>
          </div>

          <form onSubmit={calculateEMI} noValidate>
            <div className="input-grid">
              <div className="field">
                <label htmlFor="loan-amount">{translate('amount')}</label>
                <div className="input-wrap">
                  <span className="input-prefix" aria-hidden="true">₹</span>
                  <input
                    id="loan-amount"
                    type="number"
                    min="0"
                    step="any"
                    inputMode="decimal"
                    placeholder={translate('amountPlaceholder')}
                    value={amount}
                    onChange={(event) => {
                      setAmount(event.target.value)
                      setError('')
                    }}
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="annual-rate">{translate('rate')}</label>
                <div className="input-wrap">
                  <input
                    id="annual-rate"
                    type="number"
                    min="0"
                    step="any"
                    inputMode="decimal"
                    placeholder={translate('ratePlaceholder')}
                    value={rate}
                    onChange={(event) => {
                      setRate(event.target.value)
                      setError('')
                    }}
                  />
                  <span className="input-suffix" aria-hidden="true">%</span>
                </div>
              </div>
              <div className="field">
                <label htmlFor="loan-tenure">{translate('tenure')}</label>
                <div className="input-wrap">
                  <input
                    id="loan-tenure"
                    type="number"
                    min="1"
                    step="1"
                    inputMode="numeric"
                    placeholder={translate('tenurePlaceholder')}
                    value={tenure}
                    onChange={(event) => {
                      setTenure(event.target.value)
                      setError('')
                    }}
                  />
                  <span className="input-suffix">{translate('months')}</span>
                </div>
              </div>
            </div>

            {error && <p className="error-message" role="alert">{translate(error)}</p>}

            <div className="form-footer">
              <p>{translate('adjust')}</p>
              <div className="form-actions">
                <button className="secondary-button" type="button" onClick={resetCalculator}>{translate('reset')}</button>
                <button className="primary-button" type="submit">
                  {translate('calculate')} <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </form>

          {historyError && <p className="storage-message" role="status">{translate(historyError)}</p>}
        </section>

        <section className="benefit-row" aria-label={translate('benefits')}>
          <div className="benefit-item"><span className="benefit-icon">01</span><span><strong>{translate('benefit1')}</strong><small>{translate('benefit1Text')}</small></span></div>
          <div className="benefit-item"><span className="benefit-icon">02</span><span><strong>{translate('benefit2')}</strong><small>{translate('benefit2Text')}</small></span></div>
          <div className="benefit-item"><span className="benefit-icon">03</span><span><strong>{translate('benefit3')}</strong><small>{translate('benefit3Text')}</small></span></div>
        </section>

        <footer className="page-footer">
          <span>{translate('footer')}</span>
          <span className="footer-dot" aria-hidden="true">•</span>
          <button type="button" onClick={() => setActiveModal('info')}>{translate('howWorks')}</button>
        </footer>
      </div>
      <button className="assistant-fab" type="button" onClick={openAssistant}>
        <ChatIcon />
        <span>{translate('chat')}</span>
      </button>

      {activeModal && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeModal()
          }}
        >
          <section className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <div className="modal-header">
              <div>
                <span className="section-kicker">
                  {activeModal === 'result'
                    ? translate('estimate')
                    : activeModal === 'history'
                      ? translate('saved')
                      : activeModal === 'assistant'
                          ? translate('guide')
                          : translate('basics')}
                </span>
                <h2 id="modal-title">
                  {activeModal === 'result'
                    ? translate('resultTitle')
                    : activeModal === 'history'
                      ? translate('historyTitle')
                      : activeModal === 'assistant'
                          ? translate('assistantTitle')
                          : translate('infoTitle')}
                </h2>
              </div>
              <button className="modal-close" type="button" onClick={closeModal} aria-label={translate('close')}>
                <CloseIcon />
              </button>
            </div>

            {activeModal === 'result' && result && (
              <div className="result-content">
                <div className="emi-highlight">
                  <span>{translate('monthlyEmi')}</span>
                  <strong>{formatCurrency(result.emi)}</strong>
                  <small>{result.tenure.toLocaleString(locale)} {translate('monthsSuffix')}</small>
                </div>
                <div className="result-breakdown">
                  <div><span>{translate('totalInterest')}</span><strong>{formatCurrency(result.totalInterest)}</strong></div>
                  <div><span>{translate('totalPayment')}</span><strong>{formatCurrency(result.totalPayment)}</strong></div>
                </div>
                <p className="modal-footnote">{translate('resultFootnote')}</p>
              </div>
            )}

            {activeModal === 'history' && (
              <div className="history-content">
                {history.length === 0 ? (
                  <div className="empty-history">
                    <span className="empty-icon">↺</span>
                    <strong>{translate('emptyHistoryTitle')}</strong>
                    <p>{translate('emptyHistoryText')}</p>
                  </div>
                ) : (
                  <>
                    <div className="history-list">
                      {history.map((item) => (
                        <article className="history-item" key={item.id}>
                          <div className="history-item-top">
                            <div>
                              <span className="history-date">
                                {new Date(item.calculatedAt).toLocaleString(locale, {
                                  dateStyle: 'medium',
                                  timeStyle: 'short'
                                })}
                              </span>
                              <strong className="history-emi">{formatCurrency(item.emi)}<small> {translate('perMonth')}</small></strong>
                            </div>
                            <button
                              className="delete-history"
                              type="button"
                              onClick={() => deleteHistoryItem(item.id)}
                              aria-label={`${translate('historyTitle')} ${new Date(item.calculatedAt).toLocaleDateString(locale)}`}
                            >
                              <CloseIcon />
                            </button>
                          </div>
                          <div className="history-details">
                            <span>{translate('loan')} <strong>{formatCurrency(item.amount)}</strong></span>
                            <span>{translate('interestRate')} <strong>{item.rate}% {translate('perYear')}</strong></span>
                            <span>{translate('tenureShort')} <strong>{item.tenure.toLocaleString(locale)} {translate('months')}</strong></span>
                            <span>{translate('interest')} <strong>{formatCurrency(item.totalInterest)}</strong></span>
                            <span>{translate('totalPayment')} <strong>{formatCurrency(item.totalPayment)}</strong></span>
                          </div>
                        </article>
                      ))}
                    </div>
                    <button className="clear-history" type="button" onClick={() => setHistory([])}>{translate('clearHistory')}</button>
                  </>
                )}
              </div>
            )}

            {activeModal === 'assistant' && (
              <div className="assistant-content">
                <p className="assistant-note">{translate('assistantNote')}</p>
                <div className="assistant-messages" aria-live="polite">
                  {assistantMessages.map((message, index) => (
                    <div className={`chat-message ${message.sender}`} key={`${message.sender}-${index}`}>
                      {message.sender === 'assistant' && <span className="chat-avatar">₹</span>}
                      <p>
                        {message.key
                          ? typeof text[message.key] === 'function'
                            ? text[message.key](...message.params.map(formatCurrency))
                            : translate(message.key)
                          : message.text}
                      </p>
                    </div>
                  ))}
                </div>
                {assistantStep !== 'done' ? (
                  <form className="assistant-form" onSubmit={submitAssistantMessage}>
                    <label className="visually-hidden" htmlFor="assistant-answer">{translate('yourAnswer')}</label>
                    <input
                      id="assistant-answer"
                      type="number"
                      min="0"
                      step={assistantStep === 'tenure' ? '1' : 'any'}
                      inputMode={assistantStep === 'tenure' ? 'numeric' : 'decimal'}
                      placeholder={
                        assistantStep === 'amount'
                          ? translate('amountInRupees')
                          : assistantStep === 'rate'
                            ? translate('ratePercent')
                            : translate('tenureWhole')
                      }
                      value={assistantInput}
                      onChange={(event) => setAssistantInput(event.target.value)}
                    />
                    <button className="primary-button" type="submit">{translate('send')} <span aria-hidden="true">→</span></button>
                  </form>
                ) : (
                  <button className="primary-button assistant-result-button" type="button" onClick={() => setActiveModal('result')}>
                    {translate('viewBreakdown')}
                  </button>
                )}
              </div>
            )}

            {activeModal === 'info' && (
              <div className="info-content">
                <p className="info-intro">{translate('formulaIntro')}</p>
                <div className="formula-box">
                  <span>{translate('formulaLabel')}</span>
                  <strong>EMI = P × R × (1 + R)<sup>N</sup> / ((1 + R)<sup>N</sup> − 1)</strong>
                </div>
                <div className="formula-definitions">
                  <p><strong>P</strong><span>{translate('principal')}</span></p>
                  <p><strong>R</strong><span>{translate('monthlyRate')}</span></p>
                  <p><strong>N</strong><span>{translate('tenureDefinition')}</span></p>
                </div>
                <div className="calculation-notes">
                  <p>{translate('monthlyExplain')}</p>
                  <p>{translate('totalPaymentExplain')}</p>
                  <p>{translate('totalInterestExplain')}</p>
                </div>
                <div className="example-box">
                  <strong>{translate('example')}</strong>
                  <p>{translate('exampleText')}</p>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </main>
  )
}

export default App
