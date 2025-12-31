import React, { useState, useEffect } from 'react';
import './App.css';
import { ShieldIcon, BuildingIcon, HomeIcon, NightIcon, MedalIcon, StarIcon, ClockIcon, PhoneIcon, EmailIcon, LocationIcon, TimeIcon, AlertIcon } from './Icons';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [language, setLanguage] = useState('en'); // 'en' for English, 'ne' for Nepali
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  
  // Contact form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  // Careers form state
  const [careersForm, setCareersForm] = useState({
    name: '',
    email: '',
    phone: '',
    background: '',
    yearsOfService: '',
    experience: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Load TikTok embed script
    const script = document.createElement('script');
    script.src = 'https://www.tiktok.com/embed.js';
    script.async = true;
    document.body.appendChild(script);

    // Load EmailJS script
    const emailjsScript = document.createElement('script');
    emailjsScript.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
    emailjsScript.async = true;
    document.body.appendChild(emailjsScript);

    emailjsScript.onload = () => {
      if (window.emailjs) {
        window.emailjs.init('YOUR_PUBLIC_KEY'); // You'll need to get this from emailjs.com
      }
    };

    return () => {
      // Cleanup: remove scripts on unmount
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
      if (document.body.contains(emailjsScript)) {
        document.body.removeChild(emailjsScript);
      }
    };
  }, []);

  const translations = {
    en: {
      nav: {
        home: 'Home',
        about: 'About Us',
        services: 'Services',
        whyChooseUs: 'Why Choose Us',
        careers: 'Careers',
        contact: 'Contact'
      },
      hero: {
        title: 'Professional Security Backed by Experience',
        subtitle: 'Trained retired army and police personnel providing dependable security services',
        requestSecurity: 'Request Security',
        joinAsRetired: 'Join as Retired Personnel'
      },
      about: {
        title: 'About K.T.M City Security',
        subtitle: 'Empowering retired service professionals to protect our community',
        mission: 'Our Mission',
        missionText1: 'At K.T.M City Security, we believe that experience matters. Our mission is to provide exceptional security services by employing retired army, police, and experienced security personnel who bring years of disciplined service and unmatched expertise to every assignment.',
        missionText2: 'We are committed to creating meaningful employment opportunities for retired service professionals while delivering the highest standard of security protection to individuals, businesses, and organizations throughout our community.',
        value1Title: 'Experience & Discipline',
        value1Text: 'Our team consists of retired military and police personnel with proven track records',
        value2Title: 'Commitment to Safety',
        value2Text: 'We prioritize the safety and security of our clients above all else',
        value3Title: 'Professional Integrity',
        value3Text: 'Upholding the highest standards of conduct and reliability in all operations',
        imageText: 'Professional Security Team'
      },
      services: {
        title: 'Our Security Services',
        subtitle: 'Comprehensive security solutions tailored to your needs',
        corporate: {
          title: 'Corporate Security',
          text: 'Professional security guards for offices, corporate buildings, and business complexes. Access control and perimeter monitoring for complete corporate protection.'
        },
        residential: {
          title: 'Residential Security',
          text: 'Home security services including gated community patrols, private residence guards, and neighborhood watch programs. Peace of mind for residential properties.'
        },
        night: {
          title: 'Night Guard Services',
          text: 'Overnight security patrols and monitoring for businesses and residential areas. Trained guards ensuring safety during nighttime hours.'
        }
      },
      whyChooseUs: {
        title: 'Why Choose K.T.M City Security',
        subtitle: 'Experience, discipline, and reliability you can trust',
        trained: {
          title: 'Trained Retired Army/Police Staff',
          text: 'Our security personnel are retired military and police professionals with years of real-world experience in protection and law enforcement.'
        },
        experience: {
          title: 'Experience-Driven Security',
          text: 'We bring decades of collective experience from military and police service to every security assignment, ensuring professional and effective protection.'
        },
        reliable: {
          title: 'Reliable, Disciplined Workforce',
          text: 'Our team maintains the highest standards of discipline, punctuality, and professionalism inherited from military and police training.'
        },
        support: {
          title: 'Support and Monitoring',
          text: 'Security services with continuous monitoring and rapid response capabilities for any security situation.'
        }
      },
      careers: {
        title: 'Join Our Team',
        subtitle: 'Calling all retired army and police personnel',
        buildTitle: 'Build on Your Service Experience',
        buildText: 'K.T.M City Security is proud to offer meaningful employment opportunities for retired army, police, and experienced security personnel. Your years of dedicated service to our country and community have prepared you perfectly for a rewarding career in private security.',
        requirements: 'Requirements:',
        req1: 'Retired from army, police, or security services',
        req2: 'Clean service record and excellent references',
        req3: 'Physical fitness and ability to stand for extended periods',
        req4: 'Strong communication and interpersonal skills',
        req5: 'Willingness to work flexible hours including nights and weekends',
        offer: 'What We Offer:',
        offer1: 'Competitive salary and benefits package',
        offer2: 'Flexible scheduling options',
        offer3: 'Ongoing training and professional development',
        offer4: 'Supportive team environment',
        offer5: 'Opportunity to continue serving your community',
        formTitle: 'Application Form',
        fullName: 'Full Name',
        email: 'Email Address',
        phone: 'Phone Number',
        selectBackground: 'Select Service Background',
        backgroundArmy: 'Retired Army',
        backgroundPolice: 'Retired Police',
        backgroundSecurity: 'Experienced Security',
        backgroundOther: 'Other Service',
        yearsOfService: 'Years of Service',
        experienceText: 'Tell us about your experience and why you\'d like to join our team',
        submit: 'Submit Application'
      },
      location: {
        title: 'Our Location',
        subtitle: 'Visit us at our headquarters or find us on the map',
        mainOffice: 'Main Office',
        parking: 'Parking',
        parkingText: 'Free parking available on-site',
        publicTransport: 'Public Transport',
        transportText: 'Easily accessible via bus routes 12, 24, and 36',
        officeHours: 'Office Hours',
        hoursText: 'Sunday - Friday: 10:00 AM - 5:00 PM\nSaturday: Closed'
      },
      contact: {
        title: 'Get In Touch',
        subtitle: 'Contact us for a free security consultation',
        emergencyTitle: 'Emergency Response Available',
        emergencyText: 'For immediate security assistance, call our emergency hotline',
        emergency: 'Emergency:',
        phone: 'Phone',
        whatsapp: 'WhatsApp',
        email: 'Email',
        address: 'Address',
        businessHours: 'Business Hours',
        hoursText: 'Sunday - Friday: 10:00 AM - 5:00 PM\nSaturday: Closed',
        yourName: 'Your Name',
        yourEmail: 'Your Email',
        phoneNumber: 'Phone Number',
        selectService: 'Select Service Type',
        serviceCorporate: 'Corporate Security',
        serviceResidential: 'Residential Security',
        serviceNight: 'Night Guard Services',
        serviceEmergency: 'Emergency Service',
        serviceOther: 'Other',
        securityNeeds: 'Tell us about your security needs',
        requestService: 'Request Security Service'
      },
      footer: {
        tagline: 'Your trusted partner in security services. Protecting what matters most.',
        quickLinks: 'Quick Links',
        services: 'Services',
        followUs: 'Follow Us',
        commercial: 'Commercial Security',
        residential: 'Residential Security',
        nightGuard: 'Night Guard Services',
        patrol: 'Patrol Services',
        rights: 'All rights reserved.'
      }
    },
    ne: {
      nav: {
        home: 'गृह',
        about: 'हाम्रो बारेमा',
        services: 'सेवाहरू',
        whyChooseUs: 'किन हामीलाई छान्नुहोस्',
        careers: 'क्यारियर',
        contact: 'सम्पर्क'
      },
      hero: {
        title: 'अनुभवले समर्थित व्यावसायिक सुरक्षा',
        subtitle: 'प्रशिक्षित सेवानिवृत्त सेना र प्रहरी कर्मचारीहरूले विश्वसनीय सुरक्षा सेवाहरू प्रदान गर्दै',
        requestSecurity: 'सुरक्षा अनुरोध गर्नुहोस्',
        joinAsRetired: 'सेवानिवृत्त कर्मचारीको रूपमा सामेल हुनुहोस्'
      },
      about: {
        title: 'के.टी.एम सिटी सुरक्षा बारेमा',
        subtitle: 'हाम्रो समुदायको सुरक्षा गर्न सेवानिवृत्त सेवा पेशेवरहरूलाई सशक्त बनाउँदै',
        mission: 'हाम्रो मिशन',
        missionText1: 'के.टी.एम सिटी सुरक्षामा, हामी विश्वास गर्छौं कि अनुभवले मामिला गर्छ। हाम्रो मिशन भनेको सेवानिवृत्त सेना, प्रहरी, र अनुभवी सुरक्षा कर्मचारीहरूलाई रोजगारी दिएर असाधारण सुरक्षा सेवाहरू प्रदान गर्नु हो जसले हरेक कार्यमा वर्षौंको अनुशासित सेवा र अतुलनीय विशेषज्ञता ल्याउँछन्।',
        missionText2: 'हामी हाम्रो समुदायभर व्यक्तिहरू, व्यवसायहरू, र संस्थाहरूलाई उच्चतम मानकको सुरक्षा सुरक्षा प्रदान गर्दै सेवानिवृत्त सेवा पेशेवरहरूका लागि अर्थपूर्ण रोजगारी अवसरहरू सिर्जना गर्न प्रतिबद्ध छौं।',
        value1Title: 'अनुभव र अनुशासन',
        value1Text: 'हाम्रो टोलीले प्रमाणित ट्र्याक रेकर्ड भएका सेवानिवृत्त सैन्य र प्रहरी कर्मचारीहरू समावेश गर्दछ',
        value2Title: 'सुरक्षामा प्रतिबद्धता',
        value2Text: 'हामी हाम्रा ग्राहकहरूको सुरक्षा र सुरक्षालाई सबैभन्दा माथि प्राथमिकता दिन्छौं',
        value3Title: 'व्यावसायिक ईमानदारी',
        value3Text: 'सबै कार्यहरूमा आचरण र विश्वसनीयताको उच्चतम मानकहरू कायम राख्दै',
        imageText: 'व्यावसायिक सुरक्षा टोली'
      },
      services: {
        title: 'हाम्रा सुरक्षा सेवाहरू',
        subtitle: 'तपाईंको आवश्यकताहरू अनुकूल व्यापक सुरक्षा समाधानहरू',
        corporate: {
          title: 'कर्पोरेट सुरक्षा',
          text: 'कार्यालयहरू, कर्पोरेट भवनहरू, र व्यवसायिक परिसरहरूका लागि व्यावसायिक सुरक्षा गार्डहरू। पूर्ण कर्पोरेट सुरक्षाका लागि पहुँच नियन्त्रण र परिधि निगरानी।'
        },
        residential: {
          title: 'आवासीय सुरक्षा',
          text: 'गेटेड समुदाय गस्ती, निजी निवास गार्डहरू, र छिमेकी वाच कार्यक्रमहरू समावेश गर्ने घर सुरक्षा सेवाहरू। आवासीय सम्पत्तिहरूका लागि मनको शान्ति।'
        },
        night: {
          title: 'रातको गार्ड सेवाहरू',
          text: 'व्यवसाय र आवासीय क्षेत्रहरूका लागि रातभरि सुरक्षा गस्ती र निगरानी। रातको समयमा सुरक्षा सुनिश्चित गर्ने प्रशिक्षित गार्डहरू।'
        }
      },
      whyChooseUs: {
        title: 'किन के.टी.एम सिटी सुरक्षा छान्नुहोस्',
        subtitle: 'तपाईंले विश्वास गर्न सक्ने अनुभव, अनुशासन, र विश्वसनीयता',
        trained: {
          title: 'प्रशिक्षित सेवानिवृत्त सेना/प्रहरी कर्मचारी',
          text: 'हाम्रा सुरक्षा कर्मचारीहरू सेवानिवृत्त सैन्य र प्रहरी पेशेवरहरू हुन् जसको सुरक्षा र कानून प्रवर्तनमा वर्षौंको वास्तविक संसारको अनुभव छ।'
        },
        experience: {
          title: 'अनुभव-चालित सुरक्षा',
          text: 'हामी हरेक सुरक्षा कार्यमा सैन्य र प्रहरी सेवाबाट दशकौंको सामूहिक अनुभव ल्याउँछौं, व्यावसायिक र प्रभावकारी सुरक्षा सुनिश्चित गर्दै।'
        },
        reliable: {
          title: 'विश्वसनीय, अनुशासित कार्यबल',
          text: 'हाम्रो टोलीले सैन्य र प्रहरी प्रशिक्षणबाट प्राप्त अनुशासन, समयनिष्ठता, र व्यावसायिकताको उच्चतम मानकहरू कायम राख्दछ।'
        },
        support: {
          title: 'समर्थन र निगरानी',
          text: 'कुनै पनि सुरक्षा स्थितिका लागि निरन्तर निगरानी र द्रुत प्रतिक्रिया क्षमताहरूसँग सुरक्षा सेवाहरू।'
        }
      },
      careers: {
        title: 'हाम्रो टोलीमा सामेल हुनुहोस्',
        subtitle: 'सबै सेवानिवृत्त सेना र प्रहरी कर्मचारीहरूलाई बोलाउँदै',
        buildTitle: 'तपाईंको सेवा अनुभवमा निर्माण गर्नुहोस्',
        buildText: 'के.टी.एम सिटी सुरक्षा सेवानिवृत्त सेना, प्रहरी, र अनुभवी सुरक्षा कर्मचारीहरूका लागि अर्थपूर्ण रोजगारी अवसरहरू प्रदान गर्न गर्व गर्दछ। हाम्रो देश र समुदायमा तपाईंको समर्पित सेवाका वर्षहरूले तपाईंलाई निजी सुरक्षामा फलदायी क्यारियरका लागि उत्तम रूपमा तयार गरेको छ।',
        requirements: 'आवश्यकताहरू:',
        req1: 'सेना, प्रहरी, वा सुरक्षा सेवाहरूबाट सेवानिवृत्त',
        req2: 'सफा सेवा रेकर्ड र उत्कृष्ट सिफारिसहरू',
        req3: 'शारीरिक फिटनेस र लामो समयसम्म उभिने क्षमता',
        req4: 'बलियो संचार र अन्तरव्यक्तिगत सीपहरू',
        req5: 'रात र सप्ताहान्त समावेश गर्ने लचिलो घण्टाहरू काम गर्न इच्छा',
        offer: 'हामीले के प्रदान गर्छौं:',
        offer1: 'प्रतिस्पर्धी तलब र लाभ प्याकेज',
        offer2: 'लचिलो समय तालिका विकल्पहरू',
        offer3: 'निरन्तर प्रशिक्षण र व्यावसायिक विकास',
        offer4: 'सहयोगी टोली वातावरण',
        offer5: 'तपाईंको समुदायलाई सेवा जारी राख्ने अवसर',
        formTitle: 'आवेदन फारम',
        fullName: 'पूरा नाम',
        email: 'इमेल ठेगाना',
        phone: 'फोन नम्बर',
        selectBackground: 'सेवा पृष्ठभूमि छान्नुहोस्',
        backgroundArmy: 'सेवानिवृत्त सेना',
        backgroundPolice: 'सेवानिवृत्त प्रहरी',
        backgroundSecurity: 'अनुभवी सुरक्षा',
        backgroundOther: 'अन्य सेवा',
        yearsOfService: 'सेवाका वर्षहरू',
        experienceText: 'हामीलाई तपाईंको अनुभव र किन तपाईं हाम्रो टोलीमा सामेल हुन चाहनुहुन्छ भन्ने बारेमा भन्नुहोस्',
        submit: 'आवेदन पेश गर्नुहोस्'
      },
      location: {
        title: 'हाम्रो स्थान',
        subtitle: 'हाम्रो मुख्यालयमा हामीलाई भेट्नुहोस् वा नक्सामा खोज्नुहोस्',
        mainOffice: 'मुख्य कार्यालय',
        parking: 'पार्किङ',
        parkingText: 'साइटमा नि:शुल्क पार्किङ उपलब्ध',
        publicTransport: 'सार्वजनिक यातायात',
        transportText: 'बस मार्ग १२, २४, र ३६ मार्फत सजिलै पहुँच योग्य',
        officeHours: 'कार्यालय घण्टाहरू',
        hoursText: 'आइतबार - शुक्रबार: १०:०० बिहान - ५:०० बेलुका\nशनिबार: बन्द'
      },
      contact: {
        title: 'सम्पर्क गर्नुहोस्',
        subtitle: 'नि:शुल्क सुरक्षा परामर्शका लागि हामीलाई सम्पर्क गर्नुहोस्',
        emergencyTitle: 'आपतकालीन प्रतिक्रिया उपलब्ध',
        emergencyText: 'तत्काल सुरक्षा सहायताका लागि, हाम्रो आपतकालीन हटलाइनमा कल गर्नुहोस्',
        emergency: 'आपतकालीन:',
        phone: 'फोन',
        whatsapp: 'व्हाट्सएप',
        email: 'इमेल',
        address: 'ठेगाना',
        businessHours: 'व्यवसायिक घण्टाहरू',
        hoursText: 'आइतबार - शुक्रबार: १०:०० बिहान - ५:०० बेलुका\nशनिबार: बन्द',
        yourName: 'तपाईंको नाम',
        yourEmail: 'तपाईंको इमेल',
        phoneNumber: 'फोन नम्बर',
        selectService: 'सेवा प्रकार छान्नुहोस्',
        serviceCorporate: 'कर्पोरेट सुरक्षा',
        serviceResidential: 'आवासीय सुरक्षा',
        serviceNight: 'रातको गार्ड सेवाहरू',
        serviceEmergency: 'आपतकालीन सेवा',
        serviceOther: 'अन्य',
        securityNeeds: 'हामीलाई तपाईंको सुरक्षा आवश्यकताहरू बारेमा भन्नुहोस्',
        requestService: 'सुरक्षा सेवा अनुरोध गर्नुहोस्'
      },
      footer: {
        tagline: 'सुरक्षा सेवाहरूमा तपाईंको विश्वसनीय साझेदार। जुन कुरा सबैभन्दा महत्त्वपूर्ण छ त्यसको सुरक्षा गर्दै।',
        quickLinks: 'छिटो लिङ्कहरू',
        services: 'सेवाहरू',
        followUs: 'हामीलाई पछ्याउनुहोस्',
        commercial: 'व्यावसायिक सुरक्षा',
        residential: 'आवासीय सुरक्षा',
        nightGuard: 'रातको गार्ड सेवाहरू',
        patrol: 'गस्ती सेवाहरू',
        rights: 'सबै अधिकार सुरक्षित।'
      }
    }
  };

  const t = translations[language];

  // Handle contact form submission
  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMessage('');

    try {
      // Using EmailJS for direct email sending
      if (window.emailjs) {
        const templateParams = {
          to_email: 'tmgyt12345@gmail.com',
          from_name: contactForm.name,
          from_email: contactForm.email,
          phone: contactForm.phone,
          message: contactForm.message,
          subject: `Security Service Request from ${contactForm.name}`
        };

        await window.emailjs.send(
          'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
          'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
          templateParams
        );

        setSubmitMessage('Thank you! Your request has been sent successfully.');
        setContactForm({ name: '', email: '', phone: '', message: '' });
      } else {
        throw new Error('EmailJS not loaded');
      }
    } catch (error) {
      // Fallback: Send email directly using a simple service
      try {
        const response = await fetch('https://formsubmit.co/ajax/tmgyt12345@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: contactForm.name,
            email: contactForm.email,
            phone: contactForm.phone,
            message: contactForm.message,
            subject: `Security Service Request from ${contactForm.name}`
          })
        });

        if (response.ok) {
          setSubmitMessage('Thank you! Your request has been sent successfully.');
          setContactForm({ name: '', email: '', phone: '', message: '' });
        } else {
          throw new Error('Form submission failed');
        }
      } catch (fallbackError) {
        setSubmitMessage('There was an error. Please try again or contact us directly.');
      }
    } finally {
      setSubmitting(false);
      setTimeout(() => setSubmitMessage(''), 5000);
    }
  };

  // Handle careers form submission
  const handleCareersSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMessage('');

    try {
      // Using EmailJS for direct email sending
      if (window.emailjs) {
        const templateParams = {
          to_email: 'tmgyt12345@gmail.com',
          from_name: careersForm.name,
          from_email: careersForm.email,
          phone: careersForm.phone,
          background: careersForm.background,
          years_of_service: careersForm.yearsOfService,
          experience: careersForm.experience,
          subject: `Job Application from ${careersForm.name}`
        };

        await window.emailjs.send(
          'YOUR_SERVICE_ID', // Replace with your EmailJS service ID
          'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
          templateParams
        );

        setSubmitMessage('Thank you! Your application has been sent successfully.');
        setCareersForm({ name: '', email: '', phone: '', background: '', yearsOfService: '', experience: '' });
      } else {
        throw new Error('EmailJS not loaded');
      }
    } catch (error) {
      // Fallback: Send email directly using FormSubmit
      try {
        const response = await fetch('https://formsubmit.co/ajax/tmgyt12345@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: careersForm.name,
            email: careersForm.email,
            phone: careersForm.phone,
            background: careersForm.background,
            years_of_service: careersForm.yearsOfService,
            experience: careersForm.experience,
            subject: `Job Application from ${careersForm.name}`
          })
        });

        if (response.ok) {
          setSubmitMessage('Thank you! Your application has been sent successfully.');
          setCareersForm({ name: '', email: '', phone: '', background: '', yearsOfService: '', experience: '' });
        } else {
          throw new Error('Form submission failed');
        }
      } catch (fallbackError) {
        setSubmitMessage('There was an error. Please try again or contact us directly.');
      }
    } finally {
      setSubmitting(false);
      setTimeout(() => setSubmitMessage(''), 5000);
    }
  };

  return (
    <div className="App">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="logo">
            <ShieldIcon size={32} className="logo-icon-svg" />
            <span className="logo-text">KTM City Security</span>
          </div>
          <ul className="nav-menu">
            <li><a href="#home">{t.nav.home}</a></li>
            <li><a href="#about">{t.nav.about}</a></li>
            <li><a href="#services">{t.nav.services}</a></li>
            <li><a href="#why-choose-us">{t.nav.whyChooseUs}</a></li>
            <li><a href="#careers">{t.nav.careers}</a></li>
            <li><a href="#contact">{t.nav.contact}</a></li>
            <li>
              <a 
                href="#" 
                className={language === 'en' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); setLanguage('en'); }}
              >
                English
              </a>
            </li>
            <li>
              <a 
                href="#" 
                className={language === 'ne' ? 'active' : ''}
                onClick={(e) => { e.preventDefault(); setLanguage('ne'); }}
              >
                नेपाली
              </a>
            </li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div 
          className="hero-background"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('${process.env.PUBLIC_URL}/HOME_SECUIRTY.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            zIndex: 0
          }}
        ></div>
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">{t.hero.title}</h1>
          <p className="hero-subtitle">{t.hero.subtitle}</p>
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">{t.hero.requestSecurity}</a>
            <a href="#careers" className="btn btn-secondary">{t.hero.joinAsRetired}</a>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="about">
        <div className="container">
          <h2 className="section-title">{t.about.title}</h2>
          <p className="section-subtitle">{t.about.subtitle}</p>
          <div className="about-content">
            <div className="about-text">
              <h3>{t.about.mission}</h3>
              <p className="about-description">
                {t.about.missionText1}
              </p>
              <p className="about-description">
                {t.about.missionText2}
              </p>
              <div className="values">
                <div className="value">
                  <h4>{t.about.value1Title}</h4>
                  <p>{t.about.value1Text}</p>
                </div>
                <div className="value">
                  <h4>{t.about.value2Title}</h4>
                  <p>{t.about.value2Text}</p>
                </div>
                <div className="value">
                  <h4>{t.about.value3Title}</h4>
                  <p>{t.about.value3Text}</p>
                </div>
              </div>
            </div>
            <div className="about-image">
              <img 
                src="/GUARD.jpg" 
                alt="K.T.M City Security Team" 
                className="about-us-image"
                onError={(e) => {
                  // Fallback to placeholder if image not found
                  e.target.style.display = 'none';
                  e.target.nextElementSibling.style.display = 'flex';
                }}
              />
              <div className="image-placeholder" style={{ display: 'none' }}>
                <ShieldIcon size={64} className="placeholder-icon-svg" />
                <p>{t.about.imageText}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <h2 className="section-title">{t.services.title}</h2>
          <p className="section-subtitle">{t.services.subtitle}</p>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon"><BuildingIcon size={48} /></div>
              <h3>{t.services.corporate.title}</h3>
              <p>{t.services.corporate.text}</p>
            </div>
            <div className="service-card">
              <div className="service-icon"><HomeIcon size={48} /></div>
              <h3>{t.services.residential.title}</h3>
              <p>{t.services.residential.text}</p>
            </div>
            <div className="service-card">
              <div className="service-icon"><NightIcon size={48} /></div>
              <h3>{t.services.night.title}</h3>
              <p>{t.services.night.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-choose-us" className="why-choose-us">
        <div className="container">
          <h2 className="section-title">{t.whyChooseUs.title}</h2>
          <p className="section-subtitle">{t.whyChooseUs.subtitle}</p>
          <div className="why-choose-grid">
            <div className="why-card">
              <div className="why-icon"><MedalIcon size={48} /></div>
              <h3>{t.whyChooseUs.trained.title}</h3>
              <p>{t.whyChooseUs.trained.text}</p>
            </div>
            <div className="why-card">
              <div className="why-icon"><StarIcon size={48} /></div>
              <h3>{t.whyChooseUs.experience.title}</h3>
              <p>{t.whyChooseUs.experience.text}</p>
            </div>
            <div className="why-card">
              <div className="why-icon"><ShieldIcon size={48} /></div>
              <h3>{t.whyChooseUs.reliable.title}</h3>
              <p>{t.whyChooseUs.reliable.text}</p>
            </div>
            <div className="why-card">
              <div className="why-icon"><ClockIcon size={48} /></div>
              <h3>{t.whyChooseUs.support.title}</h3>
              <p>{t.whyChooseUs.support.text}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Careers Section */}
      <section id="careers" className="careers">
        <div className="container">
          <h2 className="section-title">{t.careers.title}</h2>
          <p className="section-subtitle">{t.careers.subtitle}</p>
          <div className="careers-content">
            <div className="careers-text">
              <h3>{t.careers.buildTitle}</h3>
              <p className="careers-description">
                {t.careers.buildText}
              </p>
              <div className="requirements">
                <h4>{t.careers.requirements}</h4>
                <ul>
                  <li>{t.careers.req1}</li>
                  <li>{t.careers.req2}</li>
                  <li>{t.careers.req3}</li>
                  <li>{t.careers.req4}</li>
                  <li>{t.careers.req5}</li>
                </ul>
              </div>
              <div className="benefits">
                <h4>{t.careers.offer}</h4>
                <ul>
                  <li>{t.careers.offer1}</li>
                  <li>{t.careers.offer2}</li>
                  <li>{t.careers.offer3}</li>
                  <li>{t.careers.offer4}</li>
                  <li>{t.careers.offer5}</li>
                </ul>
              </div>
            </div>
            <div className="careers-form">
              <h3>{t.careers.formTitle}</h3>
              <form className="application-form" onSubmit={handleCareersSubmit}>
                <div className="form-group">
                  <input 
                    type="text" 
                    placeholder={t.careers.fullName} 
                    value={careersForm.name}
                    onChange={(e) => setCareersForm({...careersForm, name: e.target.value})}
                    required 
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="email" 
                    placeholder={t.careers.email} 
                    value={careersForm.email}
                    onChange={(e) => setCareersForm({...careersForm, email: e.target.value})}
                    required 
                  />
                </div>
                <div className="form-group">
                  <input 
                    type="tel" 
                    placeholder={t.careers.phone} 
                    value={careersForm.phone}
                    onChange={(e) => setCareersForm({...careersForm, phone: e.target.value})}
                    required 
                  />
                </div>
                <div className="form-group">
                  <select 
                    value={careersForm.background}
                    onChange={(e) => setCareersForm({...careersForm, background: e.target.value})}
                    required
                  >
                    <option value="">{t.careers.selectBackground}</option>
                    <option value="army">{t.careers.backgroundArmy}</option>
                    <option value="police">{t.careers.backgroundPolice}</option>
                    <option value="security">{t.careers.backgroundSecurity}</option>
                    <option value="other">{t.careers.backgroundOther}</option>
                  </select>
                </div>
                <div className="form-group">
                  <input 
                    type="number" 
                    placeholder={t.careers.yearsOfService} 
                    min="0" 
                    value={careersForm.yearsOfService}
                    onChange={(e) => setCareersForm({...careersForm, yearsOfService: e.target.value})}
                    required 
                  />
                </div>
                <div className="form-group">
                  <textarea 
                    placeholder={t.careers.experienceText} 
                    rows="4" 
                    value={careersForm.experience}
                    onChange={(e) => setCareersForm({...careersForm, experience: e.target.value})}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary" disabled={submitting}>
                  {submitting ? 'Sending...' : t.careers.submit}
                </button>
                {submitMessage && (
                  <div style={{ 
                    marginTop: '1rem', 
                    padding: '0.75rem', 
                    borderRadius: '5px',
                    backgroundColor: submitMessage.includes('successfully') ? '#d4edda' : '#f8d7da',
                    color: submitMessage.includes('successfully') ? '#155724' : '#721c24',
                    textAlign: 'center'
                  }}>
                    {submitMessage}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="location">
        <div className="container">
          <h2 className="section-title">{t.location.title}</h2>
          <p className="section-subtitle">{t.location.subtitle}</p>
          <div className="location-content">
            <div className="location-info">
              <div className="location-details">
                <div className="location-item">
                  <div className="location-icon">📍</div>
                  <div>
                    <h3>{t.location.mainOffice}</h3>
                    <p>Chuchepati, Kathmandu<br />Nepal</p>
                  </div>
                </div>
                <div className="location-item">
                  <div className="location-icon">🚗</div>
                  <div>
                    <h3>{t.location.parking}</h3>
                    <p>{t.location.parkingText}</p>
                  </div>
                </div>
                <div className="location-item">
                  <div className="location-icon">🕒</div>
                  <div>
                    <h3>{t.location.officeHours}</h3>
                    <p style={{ whiteSpace: 'pre-line' }}>{t.location.hoursText}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="map-container">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d791.7195977494177!2d85.34973578234187!3d27.719315208778802!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1900633684fd%3A0xf361857412ec2386!2sK.T.M%20City%20Security!5e0!3m2!1sen!2snp!4v1767171404240!5m2!1sen!2snp"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="KTM City Security Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">{t.contact.title}</h2>
          <p className="section-subtitle">{t.contact.subtitle}</p>
          <div className="emergency-notice">
            <div className="emergency-icon"><AlertIcon size={48} /></div>
            <div className="emergency-text">
              <h3>{t.contact.emergencyTitle}</h3>
              <p>{t.contact.emergencyText}</p>
            </div>
            <div className="emergency-number">
              <a href="tel:+977-9706224560" className="btn btn-emergency">{t.contact.emergency} +977-9706224560</a>
            </div>
          </div>
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon"><PhoneIcon size={32} /></div>
                <div>
                  <h4>{t.contact.phone}</h4>
                  <p>Main: +977-9848765851<br />+977-9706224560</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon" style={{ fontSize: '32px' }}>💬</div>
                <div>
                  <h4>{t.contact.whatsapp}</h4>
                  <p>
                    <a 
                      href="https://wa.me/9779848765851" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={{ color: '#25D366', textDecoration: 'none', fontWeight: '500' }}
                    >
                      +977-9848765851
                    </a>
                  </p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><EmailIcon size={32} /></div>
                <div>
                  <h4>{t.contact.email}</h4>
                  <p>info@ktmcitysecurity.com<br />emergency@ktmcitysecurity.com</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><LocationIcon size={32} /></div>
                <div>
                  <h4>{t.contact.address}</h4>
                  <p>K.T.M City Security Headquarters<br />Chuchepati, Kathmandu<br />Nepal</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon"><TimeIcon size={32} /></div>
                <div>
                  <h4>{t.contact.businessHours}</h4>
                  <p style={{ whiteSpace: 'pre-line' }}>{t.contact.hoursText}</p>
                </div>
              </div>
            </div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <div className="form-group">
                <input 
                  type="text" 
                  placeholder={t.contact.yourName} 
                  value={contactForm.name}
                  onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <input 
                  type="email" 
                  placeholder={t.contact.yourEmail} 
                  value={contactForm.email}
                  onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <input 
                  type="tel" 
                  placeholder={t.contact.phoneNumber} 
                  value={contactForm.phone}
                  onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <textarea 
                  placeholder={t.contact.securityNeeds} 
                  rows="5" 
                  value={contactForm.message}
                  onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                  required
                ></textarea>
              </div>
              <button type="submit" className="btn btn-primary" disabled={submitting}>
                {submitting ? 'Sending...' : t.contact.requestService}
              </button>
              {submitMessage && (
                <div style={{ 
                  marginTop: '1rem', 
                  padding: '0.75rem', 
                  borderRadius: '5px',
                  backgroundColor: submitMessage.includes('successfully') ? '#d4edda' : '#f8d7da',
                  color: submitMessage.includes('successfully') ? '#155724' : '#721c24',
                  textAlign: 'center'
                }}>
                  {submitMessage}
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>KTM City Security</h3>
              <p>{t.footer.tagline}</p>
            </div>
            <div className="footer-section">
              <h4>{t.footer.quickLinks}</h4>
              <ul>
                <li><a href="#home">{t.nav.home}</a></li>
                <li><a href="#services">{t.nav.services}</a></li>
                <li><a href="#about">{t.nav.about}</a></li>
                <li><a href="#contact">{t.nav.contact}</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>{t.footer.services}</h4>
              <ul>
                <li>{t.footer.commercial}</li>
                <li>{t.footer.residential}</li>
                <li>{t.footer.nightGuard}</li>
                <li>{t.footer.patrol}</li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>{t.footer.followUs}</h4>
              <blockquote 
                className="tiktok-embed" 
                cite="https://www.tiktok.com/@ktmcityrojgar" 
                data-unique-id="ktmcityrojgar" 
                data-embed-type="creator" 
                style={{ maxWidth: '780px', minWidth: '288px' }}
              >
                <section>
                  <a 
                    target="_blank" 
                    href="https://www.tiktok.com/@ktmcityrojgar?refer=creator_embed"
                    rel="noopener noreferrer"
                  >
                    @ktmcityrojgar
                  </a>
                </section>
              </blockquote>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 KTM City Security. {t.footer.rights}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;


