/* Customer-facing legal documents, copied word for word from the approved
   Word files in docs/terms/ (see "source" on each). Each block is a heading,
   paragraph, list or table in the order it appears in the document; **text**
   marks words that are bold in the original. Change the Word file first, then
   re-import, so the site and the signed-off document never drift apart. */

export type LegalBlock =
  | { t: "h"; level: 2 | 3 | 4; text: string }
  | { t: "p"; text: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "table"; rows: string[][] };

export type LegalDocument = {
  eyebrow: string | null;
  title: string;
  subtitle: string | null;
  source: string;
  blocks: LegalBlock[];
};

export const LEGAL_DOCUMENTS = {
  "terms": {
    "eyebrow": "COMPAREMYTRIP",
    "title": "TERMS & CONDITIONS",
    "subtitle": null,
    "source": "docs/terms/COMPAREMYTRIP Terms and Conditions.docx",
    "blocks": [
      {
        "t": "p",
        "text": "Effective Date: [31/03/2026]   |   Last Updated: [22/12/2026]"
      },
      {
        "t": "p",
        "text": "These Terms & Conditions (\"Terms\", \"Terms and Conditions\") govern your access to and use of the CompareMyTrip website, mobile application, booking platforms, communication channels and travel-related services."
      },
      {
        "t": "p",
        "text": "The website and services are operated by:"
      },
      {
        "t": "p",
        "text": "**Legal Entity Name:** COMPAREMYTRIP\n**Brand Name:** CompareMyTrip\n**Registered Office:** CompareMyTrip, WorkFlo, Ranka Junction, #224, 3rd Floor, Old Madras Road, K R Puram, Bengaluru, KAR 560016 (Near TIN Factory Metro Station)\n**CIN/LLP/Proprietorship Details:** Mr. LINGARAJU GOWDA\n**GSTIN:** 29ACWPL4818K1ZR\n**Customer Support:** 080 6927 7012\n**Email:** support@comparemytrip.in\n**Website:** www.comparemytrip.in"
      },
      {
        "t": "p",
        "text": "By accessing our website, submitting an enquiry, making a booking, making payment, or using any service provided by CompareMyTrip, you acknowledge that you have read, understood and agreed to these Terms."
      },
      {
        "t": "p",
        "text": "If you do not agree with these Terms, please do not use the website or purchase our services."
      },
      {
        "t": "h",
        "level": 2,
        "text": "1. ABOUT COMPAREMYTRIP"
      },
      {
        "t": "p",
        "text": "CompareMyTrip is a travel services platform offering and/or arranging travel-related products and services including:"
      },
      {
        "t": "ul",
        "items": [
          "Sunrise treks",
          "Weekend treks",
          "Monsoon and forest treks",
          "Adventure activities",
          "Domestic holiday packages",
          "International holiday packages",
          "Flights",
          "Hotels and accommodation",
          "Transportation",
          "Visa assistance",
          "Customized travel packages",
          "Other travel-related services"
        ]
      },
      {
        "t": "p",
        "text": "Depending on the product, CompareMyTrip may act as a travel organiser, travel agent, booking facilitator, intermediary, reseller or coordinator between the customer and one or more third-party travel service providers. The precise role of CompareMyTrip may differ depending on the service booked."
      },
      {
        "t": "h",
        "level": 2,
        "text": "2. DEFINITIONS"
      },
      {
        "t": "p",
        "text": "For these Terms:"
      },
      {
        "t": "ul",
        "items": [
          "\"Company\", \"CompareMyTrip\", \"we\", \"us\" or \"our\" means the legal entity operating CompareMyTrip.",
          "\"Customer\", \"you\" or \"your\" means the person accessing our platform or purchasing/enquiring about our services.",
          "\"Supplier\" means an airline, hotel, resort, homestay, transport operator, trek operator, activity provider, DMC, visa service provider, insurance provider or other third-party service provider.",
          "\"Booking\" means a confirmed reservation for a travel service.",
          "\"Enquiry\" means a request for information, quotation or availability that has not yet been confirmed as a booking.",
          "\"Travel Service\" means any travel product or service offered, arranged or facilitated by CompareMyTrip."
        ]
      },
      {
        "t": "h",
        "level": 2,
        "text": "3. ELIGIBILITY"
      },
      {
        "t": "p",
        "text": "You must provide accurate information while using our website and booking services. Where required by law or by the relevant supplier, customers must meet applicable age, identification, fitness, passport, visa or other eligibility requirements. Where a booking is made on behalf of other travellers, the person making the booking confirms that they have authority to provide their information and accept these Terms on their behalf."
      },
      {
        "t": "h",
        "level": 2,
        "text": "4. WEBSITE INFORMATION"
      },
      {
        "t": "p",
        "text": "We make reasonable efforts to ensure that information displayed on our website is accurate and current. However, travel information can change due to:"
      },
      {
        "t": "ul",
        "items": [
          "Airline changes",
          "Hotel availability",
          "Government regulations",
          "Forest or wildlife restrictions",
          "Weather conditions",
          "Road conditions",
          "Visa regulations",
          "Supplier policies",
          "Operational circumstances",
          "Force majeure events"
        ]
      },
      {
        "t": "p",
        "text": "Accordingly, information shown online may be subject to change before or after booking. A quotation, itinerary, photograph, description or displayed price does not constitute a guarantee of availability unless expressly confirmed by CompareMyTrip."
      },
      {
        "t": "h",
        "level": 2,
        "text": "5. ENQUIRIES ARE NOT AUTOMATIC BOOKINGS"
      },
      {
        "t": "p",
        "text": "Submitting an enquiry, WhatsApp message, form, call request or quotation request does not automatically create a confirmed booking. A booking shall be considered confirmed only when:"
      },
      {
        "t": "ul",
        "items": [
          "CompareMyTrip confirms the booking; and",
          "The applicable payment has been successfully received; and",
          "A booking confirmation, voucher, ticket or other confirmation document is issued, where applicable."
        ]
      },
      {
        "t": "p",
        "text": "Until confirmation is issued, availability and pricing may change."
      },
      {
        "t": "h",
        "level": 2,
        "text": "6. PRICES"
      },
      {
        "t": "p",
        "text": "**Indicative Pricing Notice:** Any prices mentioned on our website, social media, or shared as tentative quotations are indicative only and do not constitute a binding offer. The final package cost may vary depending on your selected travel dates, hotel availability, real-time flight fares, supplier revisions, and seasonal demand."
      },
      {
        "t": "p",
        "text": "Prices displayed on our website may include or exclude taxes, permits, service fees, convenience fees, supplier charges or other applicable charges depending on the product. The final payable amount will be communicated before confirmation wherever applicable."
      },
      {
        "t": "p",
        "text": "Prices may change because of:"
      },
      {
        "t": "ul",
        "items": [
          "Supplier price changes",
          "Airline fare changes",
          "Foreign exchange fluctuations",
          "Government taxes",
          "Permit fees",
          "Fuel surcharges",
          "Seasonal pricing",
          "Availability",
          "Changes in itinerary"
        ]
      },
      {
        "t": "p",
        "text": "Unless expressly stated otherwise, quotations are subject to availability and validity specified in the quotation."
      },
      {
        "t": "h",
        "level": 2,
        "text": "7. PAYMENTS"
      },
      {
        "t": "p",
        "text": "Customers may be offered payment through available payment methods including:"
      },
      {
        "t": "ul",
        "items": [
          "UPI",
          "Credit cards",
          "Debit cards",
          "Net banking",
          "Payment gateways",
          "Bank transfer",
          "Other methods made available by CompareMyTrip"
        ]
      },
      {
        "t": "p",
        "text": "A payment is considered successful only when confirmation is received through the applicable payment system and/or CompareMyTrip. A payment being debited from a customer's bank account does not automatically mean that a booking has been confirmed. In the event of a failed, duplicate or incorrectly processed transaction, the customer should contact CompareMyTrip promptly."
      },
      {
        "t": "h",
        "level": 2,
        "text": "8. BOOKING CONFIRMATION"
      },
      {
        "t": "p",
        "text": "After successful confirmation, CompareMyTrip may issue:"
      },
      {
        "t": "ul",
        "items": [
          "Booking confirmation",
          "Invoice",
          "Travel voucher",
          "Hotel voucher",
          "Flight ticket",
          "Itinerary",
          "Activity voucher",
          "Other relevant documents"
        ]
      },
      {
        "t": "p",
        "text": "Customers are responsible for checking all details immediately after receiving confirmation. Any error relating to passenger names, dates, passport information, destinations or other material details must be reported promptly. Charges imposed by suppliers for corrections may be payable by the customer."
      },
      {
        "t": "h",
        "level": 2,
        "text": "9. TRAVELLER INFORMATION"
      },
      {
        "t": "p",
        "text": "Customers must provide accurate information. This may include:"
      },
      {
        "t": "ul",
        "items": [
          "Full name",
          "Date of birth",
          "Gender where required",
          "Contact information",
          "Passport information",
          "Visa information",
          "Emergency contact",
          "Passenger information",
          "Accommodation details",
          "Other information necessary to fulfil the booking"
        ]
      },
      {
        "t": "p",
        "text": "CompareMyTrip shall not be responsible for losses arising from incorrect or incomplete information supplied by the customer, subject to applicable law."
      },
      {
        "t": "h",
        "level": 2,
        "text": "10. FLIGHT BOOKINGS"
      },
      {
        "t": "p",
        "text": "Flight bookings are subject to the fare rules, conditions of carriage and policies of the relevant airline. Airlines may impose charges for:"
      },
      {
        "t": "ul",
        "items": [
          "Cancellation",
          "Rebooking",
          "Name correction",
          "Date change",
          "No-show",
          "Baggage",
          "Seat selection",
          "Meals",
          "Other ancillary services"
        ]
      },
      {
        "t": "p",
        "text": "Flight schedules are controlled by airlines and may change without notice. CompareMyTrip will assist customers with applicable airline-related requests to the extent reasonably possible. Where an airline cancels or changes a flight, the applicable airline rules and fare conditions will apply in addition to these Terms."
      },
      {
        "t": "h",
        "level": 2,
        "text": "11. HOTEL BOOKINGS"
      },
      {
        "t": "p",
        "text": "Hotel bookings are subject to the hotel's own terms and conditions. Room availability, room category, check-in/check-out times, deposits, taxes, meal plans, cancellation conditions and additional charges may vary. Hotels may require:"
      },
      {
        "t": "ul",
        "items": [
          "Government-issued identification",
          "Passport",
          "Security deposit",
          "Credit-card guarantee",
          "Local taxes",
          "Additional charges"
        ]
      },
      {
        "t": "p",
        "text": "Customers must comply with hotel rules."
      },
      {
        "t": "h",
        "level": 2,
        "text": "12. HOLIDAY PACKAGES"
      },
      {
        "t": "p",
        "text": "Holiday packages may contain a combination of:"
      },
      {
        "t": "ul",
        "items": [
          "Flights",
          "Hotels",
          "Transfers",
          "Sightseeing",
          "Activities",
          "Meals",
          "Guides",
          "Permits",
          "Other travel services"
        ]
      },
      {
        "t": "p",
        "text": "Inclusions and exclusions shall be specified in the quotation, itinerary or booking confirmation. Unless expressly stated, services not mentioned as included shall be treated as excluded. Itinerary sequencing may change due to operational requirements while maintaining substantially similar travel objectives where reasonably possible."
      },
      {
        "t": "h",
        "level": 2,
        "text": "13. TREKS AND ADVENTURE ACTIVITIES"
      },
      {
        "t": "p",
        "text": "Treks and adventure activities involve inherent risks. Customers must:"
      },
      {
        "t": "ul",
        "items": [
          "Follow instructions of trek leaders and operators.",
          "Follow applicable safety rules.",
          "Disclose relevant information required for safe participation.",
          "Follow age and fitness requirements.",
          "Carry required equipment and identification.",
          "Comply with forest, wildlife and government regulations."
        ]
      },
      {
        "t": "p",
        "text": "Treks may involve:"
      },
      {
        "t": "ul",
        "items": [
          "Uneven terrain",
          "Steep climbs",
          "Slippery surfaces",
          "Weather changes",
          "Remote locations",
          "Limited medical facilities",
          "Wildlife",
          "Road/transport risks",
          "Physical exertion"
        ]
      },
      {
        "t": "p",
        "text": "CompareMyTrip may modify, postpone, reroute or cancel an activity where reasonably necessary for safety, government restrictions, weather, permits, operational reasons or force majeure."
      },
      {
        "t": "h",
        "level": 2,
        "text": "14. FOREST AND GOVERNMENT PERMITS"
      },
      {
        "t": "p",
        "text": "Certain destinations require advance permits. Examples may include forest, wildlife or protected-area destinations. Permit availability is controlled by the relevant authority and cannot always be guaranteed. Where a permit is required, the customer may be required to provide accurate identification details within the required timeframe. Permit fees may be non-refundable where the relevant authority does not provide a refund."
      },
      {
        "t": "h",
        "level": 2,
        "text": "15. VISA ASSISTANCE"
      },
      {
        "t": "p",
        "text": "CompareMyTrip may provide visa assistance, documentation guidance or application coordination. However, visa approval is solely determined by the relevant embassy, consulate, immigration authority or government agency. CompareMyTrip does not guarantee:"
      },
      {
        "t": "ul",
        "items": [
          "Visa approval",
          "Visa processing time",
          "Appointment availability",
          "Immigration clearance",
          "Entry into a country",
          "Duration of stay granted",
          "Any particular visa outcome"
        ]
      },
      {
        "t": "p",
        "text": "Government/embassy fees may be non-refundable. Customers remain responsible for providing genuine, complete and accurate documents and information."
      },
      {
        "t": "h",
        "level": 2,
        "text": "16. PASSPORT AND TRAVEL DOCUMENTS"
      },
      {
        "t": "p",
        "text": "Customers are solely responsible for ensuring that they possess valid:"
      },
      {
        "t": "ul",
        "items": [
          "Passport",
          "Visa",
          "Identity documents",
          "Permits",
          "Travel insurance",
          "Vaccination certificates where required",
          "Other legally required travel documents"
        ]
      },
      {
        "t": "p",
        "text": "Passport validity and visa requirements may differ by destination. Customers should verify applicable requirements before travel."
      },
      {
        "t": "h",
        "level": 2,
        "text": "17. CANCELLATION AND REFUNDS"
      },
      {
        "t": "p",
        "text": "Cancellation and refund requests are governed by the CompareMyTrip Cancellation & Refund Policy applicable to the relevant booking. Supplier-specific cancellation rules may also apply. Refunds may be subject to:"
      },
      {
        "t": "ul",
        "items": [
          "Airline charges",
          "Hotel cancellation charges",
          "Trek operator charges",
          "Permit charges",
          "Visa/government fees",
          "Payment gateway charges where applicable",
          "Service/convenience fees",
          "Administrative charges",
          "Non-refundable supplier components"
        ]
      },
      {
        "t": "p",
        "text": "The exact refund amount will depend on the booking and applicable supplier terms."
      },
      {
        "t": "h",
        "level": 2,
        "text": "18. CUSTOMER-REQUESTED CHANGES"
      },
      {
        "t": "p",
        "text": "Changes to:"
      },
      {
        "t": "ul",
        "items": [
          "Travel dates",
          "Passenger names",
          "Hotels",
          "Flights",
          "Destinations",
          "Activities",
          "Room categories",
          "Transfers"
        ]
      },
      {
        "t": "p",
        "text": "may result in additional charges. Changes are subject to availability and supplier approval."
      },
      {
        "t": "h",
        "level": 2,
        "text": "19. NO-SHOW"
      },
      {
        "t": "p",
        "text": "If a customer does not report for a confirmed service at the specified time or location, the booking may be treated as a no-show. No-show charges shall be determined by the applicable supplier and booking conditions."
      },
      {
        "t": "h",
        "level": 2,
        "text": "20. FORCE MAJEURE"
      },
      {
        "t": "p",
        "text": "CompareMyTrip shall not be responsible for failure or delay caused by circumstances beyond reasonable control, including:"
      },
      {
        "t": "ul",
        "items": [
          "Natural disasters",
          "Severe weather",
          "Floods",
          "Landslides",
          "Earthquakes",
          "Epidemics/pandemics",
          "Government restrictions",
          "Political disturbances",
          "War",
          "Terrorism",
          "Strikes",
          "Civil unrest",
          "Airport closures",
          "Road closures",
          "Forest closures",
          "Supplier failures",
          "Airline disruptions",
          "Technical failures",
          "Other extraordinary circumstances"
        ]
      },
      {
        "t": "p",
        "text": "Where reasonably possible, CompareMyTrip will assist customers in identifying alternative arrangements. Additional costs may apply."
      },
      {
        "t": "h",
        "level": 2,
        "text": "21. THIRD-PARTY SERVICE PROVIDERS"
      },
      {
        "t": "p",
        "text": "Travel services may be provided by independent suppliers. Their terms may apply in addition to these Terms. CompareMyTrip may facilitate communication between the customer and supplier but cannot alter supplier policies unless expressly authorised to do so."
      },
      {
        "t": "h",
        "level": 2,
        "text": "22. TRAVEL INSURANCE"
      },
      {
        "t": "p",
        "text": "Customers are strongly encouraged to obtain appropriate travel insurance. Unless expressly included in the booking, travel insurance is not included. Customers are responsible for reviewing policy exclusions, coverage limits and claim procedures."
      },
      {
        "t": "h",
        "level": 2,
        "text": "23. CUSTOMER CONDUCT"
      },
      {
        "t": "p",
        "text": "Customers shall not:"
      },
      {
        "t": "ul",
        "items": [
          "Provide false information",
          "Misuse the website",
          "Attempt fraudulent bookings",
          "Use stolen payment methods",
          "Harass employees or suppliers",
          "Damage property",
          "Violate local laws",
          "Violate trek/activity safety rules",
          "Use prohibited substances during activities",
          "Attempt unauthorised access to our systems"
        ]
      },
      {
        "t": "p",
        "text": "CompareMyTrip may take appropriate action in cases of suspected fraud, abuse or unlawful activity, subject to applicable law."
      },
      {
        "t": "h",
        "level": 2,
        "text": "24. INTELLECTUAL PROPERTY"
      },
      {
        "t": "p",
        "text": "The CompareMyTrip name, logo, website content, graphics, text, photographs, designs, trademarks and other materials are protected by applicable intellectual-property laws. Users may not reproduce, copy, modify, distribute or commercially exploit our materials without prior written permission, except where permitted by law."
      },
      {
        "t": "h",
        "level": 2,
        "text": "25. USER-GENERATED CONTENT"
      },
      {
        "t": "p",
        "text": "Where customers voluntarily submit photographs, reviews, testimonials or other content, CompareMyTrip may use such content for legitimate business and promotional purposes subject to applicable law and any permissions required. Customers must not submit content that infringes third-party rights or contains unlawful material."
      },
      {
        "t": "h",
        "level": 2,
        "text": "26. REVIEWS AND FEEDBACK"
      },
      {
        "t": "p",
        "text": "Customers are encouraged to provide genuine feedback. Reviews must not contain:"
      },
      {
        "t": "ul",
        "items": [
          "False allegations",
          "Threats",
          "Hate speech",
          "Personal information of others",
          "Illegal content",
          "Misleading claims"
        ]
      },
      {
        "t": "p",
        "text": "CompareMyTrip may moderate content in accordance with applicable law and platform rules."
      },
      {
        "t": "h",
        "level": 2,
        "text": "27. WEBSITE AVAILABILITY"
      },
      {
        "t": "p",
        "text": "We aim to maintain reliable website availability but do not guarantee uninterrupted access. The website may occasionally be unavailable due to:"
      },
      {
        "t": "ul",
        "items": [
          "Maintenance",
          "Updates",
          "Technical failures",
          "Security incidents",
          "Hosting issues",
          "Third-party service failures",
          "Other circumstances beyond reasonable control"
        ]
      },
      {
        "t": "h",
        "level": 2,
        "text": "28. LIMITATION OF LIABILITY"
      },
      {
        "t": "p",
        "text": "To the extent permitted by applicable law, CompareMyTrip shall not be responsible for losses arising solely from circumstances outside its reasonable control or from the independent acts or omissions of third-party suppliers. Nothing in these Terms shall exclude or restrict liability that cannot lawfully be excluded or restricted. Nothing in these Terms is intended to deprive consumers of rights available under applicable consumer-protection law."
      },
      {
        "t": "h",
        "level": 2,
        "text": "29. INDEMNITY"
      },
      {
        "t": "p",
        "text": "To the extent permitted by law, the customer agrees to indemnify CompareMyTrip against losses, claims or expenses arising from:"
      },
      {
        "t": "ul",
        "items": [
          "False information supplied by the customer",
          "Fraudulent activity",
          "Violation of applicable law",
          "Violation of these Terms",
          "Misuse of the platform",
          "Unauthorised use of another person's payment method",
          "Infringement of third-party rights"
        ]
      },
      {
        "t": "h",
        "level": 2,
        "text": "30. PRIVACY AND PERSONAL DATA"
      },
      {
        "t": "p",
        "text": "Personal data shall be handled in accordance with the CompareMyTrip Privacy Policy and applicable data-protection law. By using our services, customers acknowledge that certain information may need to be processed and shared with relevant travel suppliers to fulfil bookings. Where consent is required, appropriate consent mechanisms shall be provided."
      },
      {
        "t": "h",
        "level": 2,
        "text": "31. ELECTRONIC COMMUNICATIONS"
      },
      {
        "t": "p",
        "text": "We collect personal details such as your name, email address, phone number, and related contact information when you submit an enquiry, request a quote, or make a booking. By voluntarily sharing your information and providing your consent, you authorize CompareMyTrip to contact you via SMS, RCS, WhatsApp, Email, voice calls, and other communication channels regarding your enquiries, bookings, and travel services. Where explicitly consented to, this authorization overrides any NDNC/DND registration for the purpose of delivering requested service updates and permitted communications in accordance with applicable TRAI regulations."
      },
      {
        "t": "p",
        "text": "Transactional and service-related communications may continue where necessary to provide or support a requested service or active booking. Promotional communications shall be handled in accordance with applicable requirements and customer preferences, and you may opt out at any time (such as by replying 'STOP' on WhatsApp or emailing support@comparemytrip.in)."
      },
      {
        "t": "h",
        "level": 2,
        "text": "32. AI AND AUTOMATED CUSTOMER SUPPORT"
      },
      {
        "t": "p",
        "text": "CompareMyTrip may use automated systems, including AI-assisted chat or WhatsApp customer-support systems, to:"
      },
      {
        "t": "ul",
        "items": [
          "Answer frequently asked questions",
          "Collect enquiry information",
          "Provide general travel information",
          "Assist with lead qualification",
          "Facilitate customer support"
        ]
      },
      {
        "t": "p",
        "text": "Automated responses do not constitute a final booking confirmation unless expressly confirmed by CompareMyTrip. Customers should verify important booking, payment, visa and refund information through official confirmation channels."
      },
      {
        "t": "h",
        "level": 2,
        "text": "33. COMPLAINTS AND GRIEVANCE REDRESSAL"
      },
      {
        "t": "p",
        "text": "Customers may submit complaints through:"
      },
      {
        "t": "p",
        "text": "**Grievance Officer:** Mr. Lingaraju Gowda\n**Email:** raju.gowda@comparemytrip.in\n**Phone:** +91 95359 76868\n**Postal Address:** CompareMyTrip, Ranka Junction, #224, 3rd Floor, Old Madras Road, K R Puram, Bengaluru, KAR 560016 (Near TIN Factory Metro Station)"
      },
      {
        "t": "p",
        "text": "A complaint reference/ticket may be provided where applicable. CompareMyTrip will process complaints in accordance with applicable law and its internal grievance procedure."
      },
      {
        "t": "h",
        "level": 2,
        "text": "34. GOVERNING LAW"
      },
      {
        "t": "p",
        "text": "These Terms shall be governed by the laws of India. Subject to applicable consumer-protection laws and jurisdictional rules, disputes may be subject to the courts/competent authorities having jurisdiction over Bengaluru, Karnataka. Nothing in this clause is intended to restrict any mandatory jurisdiction or statutory remedy available to a consumer under applicable law."
      },
      {
        "t": "h",
        "level": 2,
        "text": "35. CHANGES TO THESE TERMS"
      },
      {
        "t": "p",
        "text": "CompareMyTrip may update these Terms from time to time. The updated version will be published on the website with the applicable effective date. Material changes may be communicated through appropriate channels where required."
      },
      {
        "t": "h",
        "level": 2,
        "text": "36. SEVERABILITY"
      },
      {
        "t": "p",
        "text": "If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall continue to apply to the extent permitted by law."
      },
      {
        "t": "h",
        "level": 2,
        "text": "37. CONTACT"
      },
      {
        "t": "p",
        "text": "**CompareMyTrip**\nLegal Entity: COMPAREMYTRIP\nRegistered Address: CompareMyTrip, Ranka Junction, #224, 3rd Floor, Old Madras Road, K R Puram, Bengaluru, KAR 560016 (Near TIN Factory Metro Station)\nEmail: support@comparemytrip.in\nPhone: 080 6927 7012\nWebsite: www.comparemytrip.in"
      },
      {
        "t": "p",
        "text": "End of Terms & Conditions"
      }
    ]
  },
  "privacy": {
    "eyebrow": "COMPAREMYTRIP",
    "title": "PRIVACY POLICY & PERSONAL DATA PROTECTION NOTICE",
    "subtitle": null,
    "source": "docs/terms/COMPAREMYTRIP Privacy Policy.docx",
    "blocks": [
      {
        "t": "p",
        "text": "Effective Date: [31/03/2026]   |   Last Updated: [22/12/2026]"
      },
      {
        "t": "p",
        "text": "CompareMyTrip (\"CompareMyTrip\", \"we\", \"us\", \"our\") respects your privacy and is committed to protecting personal data processed through our website, mobile application, booking systems and customer communication channels."
      },
      {
        "t": "p",
        "text": "This Privacy Policy explains what information we collect, why we collect it, how we use it, when we share it and the choices available to you."
      },
      {
        "t": "h",
        "level": 2,
        "text": "1. WHO WE ARE"
      },
      {
        "t": "p",
        "text": "**Legal Entity:** COMPAREMYTRIP\n**Brand:** CompareMyTrip\n**Registered Address:** CompareMyTrip, WorkFlo, Ranka Junction, #224, 3rd Floor, Old Madras Road, K R Puram, Bengaluru, KAR 560016 (Near TIN Factory Metro Station)\n**Email:** support@comparemytrip.in\n**Phone:** 080 6927 7012"
      },
      {
        "t": "p",
        "text": "For applicable processing activities, CompareMyTrip may act as the entity responsible for determining the purposes and means of processing personal data."
      },
      {
        "t": "h",
        "level": 2,
        "text": "2. INFORMATION WE COLLECT"
      },
      {
        "t": "p",
        "text": "Depending on the service you request, we may collect:"
      },
      {
        "t": "h",
        "level": 3,
        "text": "A. Identity Information"
      },
      {
        "t": "ul",
        "items": [
          "Full name",
          "Date of birth",
          "Age",
          "Gender where required",
          "Nationality where required",
          "Government identification information"
        ]
      },
      {
        "t": "h",
        "level": 3,
        "text": "B. Contact Information"
      },
      {
        "t": "ul",
        "items": [
          "Mobile number",
          "Email address",
          "Residential/correspondence address",
          "Emergency contact information"
        ]
      },
      {
        "t": "h",
        "level": 3,
        "text": "C. Travel Information"
      },
      {
        "t": "ul",
        "items": [
          "Travel dates",
          "Destination",
          "Passenger details",
          "Passport information",
          "Visa information",
          "Accommodation preferences",
          "Travel preferences",
          "Booking history"
        ]
      },
      {
        "t": "h",
        "level": 3,
        "text": "D. Payment Information"
      },
      {
        "t": "p",
        "text": "Payments may be processed through third-party payment service providers. CompareMyTrip may receive transaction-related information such as:"
      },
      {
        "t": "ul",
        "items": [
          "Payment status",
          "Transaction reference",
          "Payment method",
          "Amount",
          "Refund status"
        ]
      },
      {
        "t": "p",
        "text": "We do not ordinarily require customers to provide their complete card PIN, CVV or banking password to CompareMyTrip. Customers should never share banking passwords, OTPs or PINs with CompareMyTrip employees or chat agents."
      },
      {
        "t": "h",
        "level": 3,
        "text": "E. Communication Information"
      },
      {
        "t": "p",
        "text": "We may process information provided through:"
      },
      {
        "t": "ul",
        "items": [
          "Website forms",
          "Email",
          "WhatsApp",
          "Telephone calls",
          "Chat",
          "Customer-support conversations",
          "Reviews and feedback"
        ]
      },
      {
        "t": "h",
        "level": 3,
        "text": "F. Technical Information"
      },
      {
        "t": "p",
        "text": "Where applicable, we may collect:"
      },
      {
        "t": "ul",
        "items": [
          "IP address",
          "Browser type",
          "Device information",
          "Operating system",
          "Website activity",
          "Cookies",
          "Approximate location information",
          "Referral information",
          "Analytics information"
        ]
      },
      {
        "t": "h",
        "level": 2,
        "text": "3. WHY WE USE PERSONAL DATA"
      },
      {
        "t": "p",
        "text": "We may process personal data to:"
      },
      {
        "t": "ul",
        "items": [
          "Respond to enquiries.",
          "Create quotations.",
          "Process bookings.",
          "Issue tickets and vouchers.",
          "Arrange accommodation.",
          "Arrange transportation.",
          "Process visa assistance requests.",
          "Arrange trek permits where applicable.",
          "Process payments.",
          "Process refunds.",
          "Communicate booking updates.",
          "Provide customer support.",
          "Verify customer information.",
          "Prevent fraud and misuse.",
          "Maintain business and accounting records.",
          "Meet legal or regulatory requirements.",
          "Improve our website and services.",
          "Send promotional communications where permitted.",
          "Manage reviews and feedback.",
          "Operate AI-assisted customer-support systems."
        ]
      },
      {
        "t": "h",
        "level": 2,
        "text": "4. TRAVEL SUPPLIER SHARING"
      },
      {
        "t": "p",
        "text": "Certain personal data must be shared with relevant service providers to fulfil a booking. Depending on the booking, recipients may include:"
      },
      {
        "t": "ul",
        "items": [
          "Airlines",
          "Hotels",
          "Resorts",
          "Homestays",
          "Transport providers",
          "Trek operators",
          "Activity providers",
          "Destination management companies",
          "Visa processing partners",
          "Government/immigration authorities",
          "Forest authorities",
          "Insurance providers",
          "Payment processors",
          "Technology/service providers"
        ]
      },
      {
        "t": "p",
        "text": "We seek to share information relevant to the service being provided."
      },
      {
        "t": "h",
        "level": 2,
        "text": "5. INTERNATIONAL DATA TRANSFERS"
      },
      {
        "t": "p",
        "text": "International travel bookings may require personal information to be transferred to service providers or authorities located outside India. Such processing may be necessary to fulfil the requested travel service and shall be handled in accordance with applicable law."
      },
      {
        "t": "h",
        "level": 2,
        "text": "6. COMMUNICATION CONSENT & MARKETING"
      },
      {
        "t": "p",
        "text": "We collect personal details such as your name, email address, phone number, and related contact information when you submit an enquiry, request a quote, or make a booking. By voluntarily sharing your information and providing your consent, you authorize CompareMyTrip to contact you via SMS, RCS, WhatsApp, Email, voice calls, and other communication channels regarding your enquiries, bookings, and travel services. Where explicitly consented to, this authorization overrides any NDNC/DND registration for the purpose of delivering requested service updates and permitted communications in accordance with applicable TRAI regulations."
      },
      {
        "t": "p",
        "text": "Where applicable and based on your consent, CompareMyTrip may send promotional communications relating to:"
      },
      {
        "t": "ul",
        "items": [
          "Treks",
          "Holiday packages",
          "Travel offers",
          "Discounts",
          "New destinations",
          "Travel information"
        ]
      },
      {
        "t": "p",
        "text": "Promotional communication preferences may be managed or opted out of at any time through available unsubscribe or opt-out mechanisms (such as replying 'STOP' on WhatsApp or emailing support@comparemytrip.in)."
      },
      {
        "t": "p",
        "text": "Transactional and service-related communications required to complete or support an active enquiry or booking may continue even if promotional communications are declined."
      },
      {
        "t": "h",
        "level": 2,
        "text": "7. COOKIES"
      },
      {
        "t": "p",
        "text": "CompareMyTrip may use cookies and similar technologies for:"
      },
      {
        "t": "ul",
        "items": [
          "Website functionality",
          "Security",
          "Analytics",
          "Performance",
          "Personalisation",
          "Advertising and campaign measurement"
        ]
      },
      {
        "t": "p",
        "text": "Where applicable, users may manage cookie preferences through browser or website controls."
      },
      {
        "t": "h",
        "level": 2,
        "text": "8. AI AND AUTOMATED SYSTEMS"
      },
      {
        "t": "p",
        "text": "CompareMyTrip may use AI-assisted systems for customer communication and lead qualification. Such systems may process information provided during customer conversations for purposes including:"
      },
      {
        "t": "ul",
        "items": [
          "Responding to enquiries",
          "Understanding travel requirements",
          "Providing general information",
          "Routing enquiries",
          "Supporting customer service"
        ]
      },
      {
        "t": "p",
        "text": "AI-generated information should not be treated as a final booking confirmation, visa approval, refund commitment or other legally binding confirmation unless issued by an authorised CompareMyTrip representative."
      },
      {
        "t": "h",
        "level": 2,
        "text": "9. DATA RETENTION"
      },
      {
        "t": "p",
        "text": "We retain personal data only for as long as reasonably necessary for the purposes for which it was collected, including:"
      },
      {
        "t": "ul",
        "items": [
          "Providing services",
          "Maintaining booking records",
          "Accounting",
          "Tax compliance",
          "Legal compliance",
          "Dispute resolution",
          "Fraud prevention",
          "Legitimate business purposes"
        ]
      },
      {
        "t": "p",
        "text": "Different categories of information may have different retention periods. Where personal data is no longer required and there is no legal requirement to retain it, appropriate deletion or anonymisation measures may be taken."
      },
      {
        "t": "h",
        "level": 2,
        "text": "10. DATA SECURITY"
      },
      {
        "t": "p",
        "text": "CompareMyTrip shall implement reasonable technical and organisational safeguards appropriate to the personal data processed. Customers should also protect their accounts, devices and communication channels. CompareMyTrip will not request:"
      },
      {
        "t": "ul",
        "items": [
          "OTPs",
          "ATM PINs",
          "Banking passwords",
          "Card PINs"
        ]
      },
      {
        "t": "p",
        "text": "through ordinary customer-support communications."
      },
      {
        "t": "h",
        "level": 2,
        "text": "11. DATA BREACHES"
      },
      {
        "t": "p",
        "text": "Where a personal-data breach occurs, CompareMyTrip will take appropriate steps in accordance with applicable legal requirements, including assessment, containment, investigation and notification where required."
      },
      {
        "t": "h",
        "level": 2,
        "text": "12. YOUR RIGHTS"
      },
      {
        "t": "p",
        "text": "Subject to applicable law and the relevant implementation timeline, individuals may have rights relating to their personal data, including rights concerning:"
      },
      {
        "t": "ul",
        "items": [
          "Access to information",
          "Correction",
          "Updating",
          "Withdrawal of consent where processing is based on consent",
          "Deletion/erasure where applicable",
          "Grievance redressal",
          "Nomination of another individual where applicable under law"
        ]
      },
      {
        "t": "p",
        "text": "**Requests may be submitted to:**\nPrivacy Contact: Mr. Lingaraju Gowda\nEmail: raju.gowda@comparemytrip.in\nPhone: 080 6927 7012"
      },
      {
        "t": "p",
        "text": "We may require reasonable verification before processing a request."
      },
      {
        "t": "h",
        "level": 2,
        "text": "13. WITHDRAWAL OF CONSENT"
      },
      {
        "t": "p",
        "text": "Where processing is based on consent, you may withdraw consent through the mechanism made available by CompareMyTrip. Withdrawal of consent shall not affect processing that is otherwise permitted or required by law. Withdrawal may affect our ability to provide certain services where the relevant information is necessary to fulfil the service."
      },
      {
        "t": "h",
        "level": 2,
        "text": "14. CHILDREN"
      },
      {
        "t": "p",
        "text": "CompareMyTrip does not knowingly seek unnecessary personal information from children. Where a booking involves a child, information necessary for the travel service may be collected from an authorised parent, guardian or person legally entitled to provide it. Additional requirements may apply depending on the nature of the service and applicable law."
      },
      {
        "t": "h",
        "level": 2,
        "text": "15. THIRD-PARTY WEBSITES"
      },
      {
        "t": "p",
        "text": "Our website may contain links to third-party websites, booking platforms, payment providers or supplier websites. We are not responsible for the privacy practices of independent third parties. Customers should review the relevant third party's privacy policy before submitting information."
      },
      {
        "t": "h",
        "level": 2,
        "text": "16. PAYMENT SERVICE PROVIDERS"
      },
      {
        "t": "p",
        "text": "Payments may be processed by independent payment providers. Payment providers may process information under their own privacy and security policies. CompareMyTrip does not ask customers to share payment passwords, OTPs or PINs with us."
      },
      {
        "t": "h",
        "level": 2,
        "text": "17. GRIEVANCE REDRESSAL"
      },
      {
        "t": "p",
        "text": "Privacy complaints may be submitted to:"
      },
      {
        "t": "p",
        "text": "**Grievance Officer:** Mr. Lingaraju Gowda\n**Email:** raju.gowda@comparemytrip.in\n**Phone:** +91 95359 76868\n**Postal Address:** CompareMyTrip, Ranka Junction, #224, 3rd Floor, Old Madras Road, K R Puram, Bengaluru, KAR 560016 (Near TIN Factory Metro Station)"
      },
      {
        "t": "p",
        "text": "We will review and respond to privacy-related complaints in accordance with applicable law."
      },
      {
        "t": "h",
        "level": 2,
        "text": "18. POLICY CHANGES"
      },
      {
        "t": "p",
        "text": "We may update this Privacy Policy from time to time. The latest version will be published on our website with the applicable effective date."
      },
      {
        "t": "h",
        "level": 2,
        "text": "19. CONTACT US"
      },
      {
        "t": "p",
        "text": "**CompareMyTrip**\nLegal Entity: COMPAREMYTRIP\nAddress: CompareMyTrip, Ranka Junction, #224, 3rd Floor, Old Madras Road, K R Puram, Bengaluru, KAR 560016 (Near TIN Factory Metro Station)\nPrivacy Email: support@comparemytrip.in\nCustomer Support: 080 6927 7012\nWebsite: www.comparemytrip.in"
      },
      {
        "t": "p",
        "text": "End of Privacy Policy"
      }
    ]
  },
  "refund": {
    "eyebrow": "COMPAREMYTRIP",
    "title": "CANCELLATION & REFUND POLICY",
    "subtitle": null,
    "source": "docs/terms/COMPAREMYTRIP Cancellation and Refund policy.docx",
    "blocks": [
      {
        "t": "p",
        "text": "Effective Date: [31/03/2026]   |   Last Updated: [22/12/2026]"
      },
      {
        "t": "p",
        "text": "This Cancellation & Refund Policy applies to bookings made through CompareMyTrip, subject to the specific cancellation terms communicated for the relevant travel product."
      },
      {
        "t": "p",
        "text": "Because different travel services are supplied by different providers, cancellation charges may vary significantly."
      },
      {
        "t": "h",
        "level": 2,
        "text": "1. GENERAL PRINCIPLES"
      },
      {
        "t": "p",
        "text": "Every booking is subject to the cancellation terms applicable to that particular service. Before completing payment, customers should review:"
      },
      {
        "t": "ul",
        "items": [
          "Cancellation deadline",
          "Refund eligibility",
          "Supplier cancellation charges",
          "Non-refundable components",
          "Payment/service charges",
          "Amendment charges",
          "No-show conditions"
        ]
      },
      {
        "t": "p",
        "text": "Where a specific booking condition differs from this general policy, the booking-specific condition shall apply to the extent permitted by applicable law."
      },
      {
        "t": "h",
        "level": 2,
        "text": "2. CUSTOMER CANCELLATION REQUEST"
      },
      {
        "t": "p",
        "text": "All cancellation or rescheduling requests must be submitted in writing through official CompareMyTrip channels (emailing support@comparemytrip.in or messaging our official WhatsApp Business number). Verbal requests are not accepted."
      },
      {
        "t": "p",
        "text": "A cancellation is not considered effective merely because the customer:"
      },
      {
        "t": "ul",
        "items": [
          "Stops responding",
          "Does not attend",
          "Sends a message to an unofficial number",
          "Does not make the balance payment"
        ]
      },
      {
        "t": "p",
        "text": "The cancellation date shall ordinarily be determined from the date and time CompareMyTrip receives the written cancellation request through an authorised channel."
      },
      {
        "t": "h",
        "level": 2,
        "text": "3. SUNRISE TREKS & ONE-DAY TRIPS"
      },
      {
        "t": "p",
        "text": "Cancellation charges shall depend on the trek date, operator policy, transportation arrangements, permit arrangements, and advance supplier payments. Where a booking-specific cancellation schedule is provided at the time of booking, that schedule will apply. Unless stated otherwise in the booking confirmation, the following standard slabs apply:"
      },
      {
        "t": "ul",
        "items": [
          "72+ hours before departure: 75% refund of the trek fee (or 100% credit voucher valid for 6 months).",
          "48 to 72 hours before departure: 50% refund (or 50% credit voucher).",
          "Less than 48 hours before departure / No-show: 0% refund (non-refundable, as transport and permit costs are already committed)."
        ]
      },
      {
        "t": "p",
        "text": "For permit-based treks, permit fees already paid to government or forest authorities in the participant's name are strictly non-refundable and non-transferable where the authority does not provide a refund."
      },
      {
        "t": "h",
        "level": 2,
        "text": "4. MONSOON / FOREST TREKS"
      },
      {
        "t": "p",
        "text": "Monsoon and forest treks may involve:"
      },
      {
        "t": "ul",
        "items": [
          "Forest permits",
          "Restricted entry",
          "Transportation",
          "Homestays",
          "Jeep arrangements",
          "Trek operators"
        ]
      },
      {
        "t": "p",
        "text": "Cancellation charges may therefore include non-refundable supplier and permit components. Where weather or government restrictions require CompareMyTrip or the operator to cancel or postpone a trek, customers will be informed of the available alternatives (such as a rescheduled batch or credit voucher) or refund treatment applicable to the booking."
      },
      {
        "t": "h",
        "level": 2,
        "text": "5. WEEKEND & DOMESTIC HOLIDAY PACKAGES"
      },
      {
        "t": "p",
        "text": "Refunds depend on the individual components of the package. Potentially non-refundable components may include:"
      },
      {
        "t": "ul",
        "items": [
          "Hotel deposits",
          "Airline fares",
          "Transport",
          "Activity bookings",
          "Entrance tickets",
          "Permits",
          "Supplier advances",
          "DMC charges"
        ]
      },
      {
        "t": "p",
        "text": "Unless a booking-specific cancellation schedule is provided in the quotation or booking confirmation, the following standard slabs apply:"
      },
      {
        "t": "ul",
        "items": [
          "30 days or more before departure: Booking deposit or 20% of package cost (whichever is higher) plus non-refundable supplier fees (flights/permits) deducted.",
          "15 to 29 days before departure: 50% of total package cost deducted.",
          "Less than 15 days before departure / No-show: 100% cancellation charge (No refund)."
        ]
      },
      {
        "t": "p",
        "text": "Peak Dates Notice: Bookings falling between 20 December and 5 January, long weekends, national holidays, or promotional discounted fares may be strictly non-refundable once confirmed, as suppliers enforce complete freezes during these periods."
      },
      {
        "t": "h",
        "level": 2,
        "text": "6. INTERNATIONAL HOLIDAY PACKAGES"
      },
      {
        "t": "p",
        "text": "International packages may contain multiple suppliers and advance commitments. Cancellation charges may include:"
      },
      {
        "t": "ul",
        "items": [
          "Airline cancellation charges",
          "Hotel cancellation charges",
          "DMC charges",
          "Visa fees",
          "Embassy/government fees",
          "Activity charges",
          "Transportation",
          "Supplier deposits",
          "Foreign-exchange differences where applicable",
          "CompareMyTrip service charges where disclosed"
        ]
      },
      {
        "t": "p",
        "text": "The exact refund shall be calculated based on the booking components and applicable supplier rules."
      },
      {
        "t": "h",
        "level": 2,
        "text": "7. FLIGHT BOOKINGS"
      },
      {
        "t": "p",
        "text": "Flight cancellations and changes are subject to the airline's applicable fare rules. Depending on the fare, refund may be:"
      },
      {
        "t": "ul",
        "items": [
          "Fully refundable",
          "Partially refundable",
          "Refundable after deduction of applicable charges",
          "Non-refundable, subject to applicable law and airline rules"
        ]
      },
      {
        "t": "p",
        "text": "CompareMyTrip may also charge a disclosed service/convenience fee where applicable. Airline cancellation rules shall be communicated to the customer wherever reasonably available before booking."
      },
      {
        "t": "h",
        "level": 2,
        "text": "8. HOTEL BOOKINGS"
      },
      {
        "t": "p",
        "text": "Hotel cancellation rules depend on the selected rate and property. Rates may be:"
      },
      {
        "t": "ul",
        "items": [
          "Free cancellation",
          "Partially refundable",
          "Non-refundable",
          "Refundable until a specified deadline"
        ]
      },
      {
        "t": "p",
        "text": "After the applicable deadline, supplier charges may apply."
      },
      {
        "t": "h",
        "level": 2,
        "text": "9. VISA SERVICES"
      },
      {
        "t": "p",
        "text": "Visa fees charged by governments, embassies, consulates or visa centres may be non-refundable. CompareMyTrip's service fees may also be subject to the service terms disclosed at the time of engagement. Visa refusal, delay or non-issuance does not automatically create an entitlement to refund of government fees or third-party charges."
      },
      {
        "t": "h",
        "level": 2,
        "text": "10. CUSTOMER-REQUESTED CHANGES & SLOT TRANSFERS"
      },
      {
        "t": "p",
        "text": "A date change, name correction, itinerary change or other amendment may be treated as a cancellation and rebooking where required by the supplier. Additional charges may apply."
      },
      {
        "t": "p",
        "text": "Slot Transfers for Weekend Treks: If you cannot attend a Weekend Trek, you may request to transfer your slot to a replacement participant at least 24 hours before departure at no extra service fee, provided any non-transferable government or forest permit fee is paid freshly by the replacement participant."
      },
      {
        "t": "h",
        "level": 2,
        "text": "11. NO-SHOW"
      },
      {
        "t": "p",
        "text": "Failure to attend a booked service at the specified reporting time and pickup point may result in loss of the booking and applicable supplier charges. A no-show is not automatically eligible for a refund."
      },
      {
        "t": "h",
        "level": 2,
        "text": "12. BALANCE PAYMENT DEFAULT"
      },
      {
        "t": "p",
        "text": "Where a customer fails to pay the balance by the agreed deadline, CompareMyTrip may cancel the booking subject to the booking terms. Any refund, if applicable, shall be calculated after applicable supplier and contractual deductions."
      },
      {
        "t": "h",
        "level": 2,
        "text": "13. CANCELLATION BY COMPAREMYTRIP"
      },
      {
        "t": "p",
        "text": "If CompareMyTrip cancels a confirmed service for reasons within its control (including insufficient group size), the customer will be offered either:"
      },
      {
        "t": "ul",
        "items": [
          "A free transfer to another upcoming date/batch; OR",
          "A 100% refund of the amount paid to CompareMyTrip (excluding any already-utilized, non-refundable third-party permit or flight charges imposed by government agencies or airlines)."
        ]
      },
      {
        "t": "p",
        "text": "Where cancellation results from circumstances outside CompareMyTrip's reasonable control, the refund shall depend on amounts recoverable from suppliers and the applicable booking terms, without limiting mandatory consumer rights."
      },
      {
        "t": "h",
        "level": 2,
        "text": "14. AIRLINE / HOTEL / SUPPLIER CANCELLATION"
      },
      {
        "t": "p",
        "text": "If a third-party supplier cancels a service, CompareMyTrip will assist the customer in accordance with the supplier's applicable policy. Where a supplier provides a refund, CompareMyTrip will process the corresponding customer refund after receiving or reconciling the relevant amount, subject to applicable deductions that were disclosed and legally permissible."
      },
      {
        "t": "h",
        "level": 2,
        "text": "15. FORCE MAJEURE"
      },
      {
        "t": "p",
        "text": "Where cancellation occurs because of:"
      },
      {
        "t": "ul",
        "items": [
          "Natural disaster",
          "Flood",
          "Landslide",
          "Severe weather",
          "Government restriction",
          "Forest closure",
          "War",
          "Civil unrest",
          "Pandemic/epidemic",
          "Airport closure",
          "Road closure",
          "Other extraordinary circumstances"
        ]
      },
      {
        "t": "p",
        "text": "the available refund or alternative arrangement will depend on supplier recoveries, booking conditions and applicable law."
      },
      {
        "t": "h",
        "level": 2,
        "text": "16. REFUND PROCESSING"
      },
      {
        "t": "p",
        "text": "Approved refunds will normally be processed back to the original payment method within 7 to 10 business days from the date of cancellation confirmation, unless another method is legally or operationally appropriate. Final credit timelines may depend on:"
      },
      {
        "t": "ul",
        "items": [
          "Bank",
          "Card issuer",
          "Payment gateway",
          "Supplier",
          "International payment network",
          "Reconciliation process"
        ]
      },
      {
        "t": "p",
        "text": "Payment gateway convenience fees (if applicable) are non-refundable. CompareMyTrip will communicate the refund status where reasonably possible."
      },
      {
        "t": "h",
        "level": 2,
        "text": "17. DUPLICATE PAYMENTS"
      },
      {
        "t": "p",
        "text": "If a customer has made a genuine duplicate payment for the same booking, CompareMyTrip will investigate the transaction. Once verified, the excess amount may be refunded after reconciliation."
      },
      {
        "t": "h",
        "level": 2,
        "text": "18. REFUND CALCULATION"
      },
      {
        "t": "p",
        "text": "Where applicable:"
      },
      {
        "t": "p",
        "text": "**Customer Refund = Amount Received – Applicable Supplier Charges – Applicable Non-Refundable Components – Lawfully Applicable Charges**"
      },
      {
        "t": "p",
        "text": "The calculation will be communicated to the customer where required."
      },
      {
        "t": "h",
        "level": 2,
        "text": "19. NON-REFUNDABLE COMPONENTS"
      },
      {
        "t": "p",
        "text": "A booking may contain components that are expressly non-refundable. Examples include:"
      },
      {
        "t": "ul",
        "items": [
          "Certain airline fares",
          "Visa/embassy fees",
          "Government permit fees",
          "Certain hotel rates",
          "Supplier deposits",
          "Special event tickets",
          "Certain activity bookings"
        ]
      },
      {
        "t": "p",
        "text": "Non-refundable conditions must not be used to exclude rights that cannot legally be excluded."
      },
      {
        "t": "h",
        "level": 2,
        "text": "20. REFUND DISPUTES & GRIEVANCE REDRESSAL"
      },
      {
        "t": "p",
        "text": "If a customer disagrees with a refund calculation, they may contact the CompareMyTrip Grievance Officer (Mr. Lingaraju Gowda, Email: raju.gowda@comparemytrip.in, Phone: +91 95359 76868) with:"
      },
      {
        "t": "ul",
        "items": [
          "Booking reference",
          "Customer name",
          "Payment reference",
          "Cancellation request",
          "Relevant correspondence"
        ]
      },
      {
        "t": "p",
        "text": "The matter will be reviewed based on the booking terms, applicable supplier conditions, and Indian consumer protection laws."
      },
      {
        "t": "h",
        "level": 2,
        "text": "21. IMPORTANT CUSTOMER NOTICE"
      },
      {
        "t": "p",
        "text": "Customers should not assume that:"
      },
      {
        "t": "ul",
        "items": [
          "Every booking is refundable.",
          "A visa fee is refundable.",
          "An airline fare is refundable.",
          "A hotel reservation is refundable.",
          "A permit fee is refundable.",
          "A supplier cancellation automatically results in an immediate refund."
        ]
      },
      {
        "t": "p",
        "text": "The exact conditions applicable to each booking will be communicated as part of the booking process."
      },
      {
        "t": "h",
        "level": 2,
        "text": "22. CONTACT FOR CANCELLATION"
      },
      {
        "t": "p",
        "text": "**CompareMyTrip Customer Support**\nEmail: support@comparemytrip.in\nPhone/WhatsApp: 080 6927 7012\nBusiness Hours: 09:00 – 19:00 IST"
      },
      {
        "t": "p",
        "text": "Customers should quote their booking reference when requesting cancellation."
      },
      {
        "t": "p",
        "text": "End of Cancellation & Refund Policy"
      }
    ]
  },
  "trustGuarantee": {
    "eyebrow": null,
    "title": "COMPAREMYTRIP TRUST GUARANTEE",
    "subtitle": "Hotel & Holiday Protection",
    "source": "docs/terms/COMPAREMYTRIP TRUST GUARANTEE.docx",
    "blocks": [
      {
        "t": "p",
        "text": "Effective Date: [31/03/2026]   |   Last Updated: [22/12/2026]"
      },
      {
        "t": "p",
        "text": "The CompareMyTrip Trust Guarantee is an additional customer-assurance programme offered directly by CompareMyTrip on selected travel packages and bookings approved by CompareMyTrip. It is designed to provide customers with additional assistance and specified remedies when certain eligible service issues occur during a covered booking."
      },
      {
        "t": "p",
        "text": "**IMPORTANT:** The CompareMyTrip Trust Guarantee does NOT automatically apply to all packages, hotels, flights, treks, visa services or other products and services listed on CompareMyTrip. Benefits apply only to bookings specifically identified as **Trust Guarantee Eligible / Trust Guaranteed** in the applicable package, quotation, booking page, booking confirmation, or official booking communication."
      },
      {
        "t": "h",
        "level": 2,
        "text": "PART A — HOTEL TRUST GUARANTEE"
      },
      {
        "t": "h",
        "level": 3,
        "text": "1. Delayed Hotel Check-In"
      },
      {
        "t": "p",
        "text": "If check-in is delayed by more than two (2) hours beyond the hotel's standard check-in time for reasons attributable to an issue covered by the Trust Guarantee, CompareMyTrip may provide compensation of up to ₹2,000, subject to verification and eligibility. This does not apply where the delay results from government restrictions, natural events, force majeure, or customer-related circumstances."
      },
      {
        "t": "h",
        "level": 3,
        "text": "2. Hotel Has Not Received Booking Confirmation"
      },
      {
        "t": "p",
        "text": "CompareMyTrip verifies and reconfirms hotel reservations before arrival. If the customer is denied check-in because the hotel cannot locate a confirmed eligible reservation, the customer must immediately contact CompareMyTrip support (+91 95359 76868 / 080 6927 7012 / support@comparemytrip.in). Our team will resolve the issue with the hotel or, subject to availability, arrange an alternative property of the same or reasonably comparable category."
      },
      {
        "t": "h",
        "level": 3,
        "text": "3. Hotel Dishonours Confirmed Booking"
      },
      {
        "t": "p",
        "text": "If a hotel refuses to honour an eligible confirmed booking for reasons attributable to the hotel, CompareMyTrip will work with the customer and hotel to arrange alternative accommodation of a similar category, subject to availability and local operating conditions."
      },
      {
        "t": "h",
        "level": 3,
        "text": "4. Customer Reasonably Declines Alternative Property"
      },
      {
        "t": "p",
        "text": "Where an eligible booking is dishonoured by the hotel and the customer reasonably declines the alternative properties offered, CompareMyTrip may reimburse eligible direct replacement hotel expenses up to the lowest of:"
      },
      {
        "t": "ul",
        "items": [
          "The invoice amount of the replacement hotel booking;",
          "150% of the original hotel booking amount; or",
          "100% of the original hotel booking amount plus ₹15,000."
        ]
      },
      {
        "t": "p",
        "text": "A valid invoice and payment receipt for the replacement accommodation are mandatory for verification and reimbursement."
      },
      {
        "t": "h",
        "level": 3,
        "text": "5. Wrong Room Type Provided"
      },
      {
        "t": "p",
        "text": "Where the room category provided is materially different from the confirmed room type in an eligible booking, CompareMyTrip will first attempt to rectify the issue with the hotel. If it cannot reasonably be rectified, compensation shall be the lower of:"
      },
      {
        "t": "ul",
        "items": [
          "50% of the applicable booking amount; or",
          "Two times the applicable price difference between the confirmed room type and the room type actually provided,"
        ]
      },
      {
        "t": "p",
        "text": "subject to a maximum compensation of ₹20,000. Supporting evidence (photographs, booking voucher, hotel correspondence) may be required."
      },
      {
        "t": "h",
        "level": 3,
        "text": "6. Stay Does Not Match Promised Inclusions"
      },
      {
        "t": "p",
        "text": "If a confirmed inclusion, facility, or benefit is missing or materially different from what was promised, the customer must notify CompareMyTrip during the stay so we can liaise with the hotel to rectify it. Where it cannot be rectified, the remedy will depend on the nature and value of the missing inclusion and the specific Trust Guarantee coverage."
      },
      {
        "t": "h",
        "level": 2,
        "text": "PART B — HOLIDAY PACKAGE TRUST GUARANTEE"
      },
      {
        "t": "h",
        "level": 3,
        "text": "7. Late Private Airport Pickup"
      },
      {
        "t": "p",
        "text": "For an eligible private airport transfer, if the confirmed pickup is delayed by more than 20 minutes beyond the scheduled pickup time (excluding delays outside reasonable control such as traffic, weather, or flight shifts), CompareMyTrip will refund 100% of the applicable transfer amount, up to ₹2,000, subject to verification."
      },
      {
        "t": "h",
        "level": 3,
        "text": "8. Airport Pickup or Drop Not Provided"
      },
      {
        "t": "p",
        "text": "If an eligible confirmed airport pickup or drop is not provided, the customer must immediately contact CompareMyTrip before arranging an alternative, where circumstances permit. If the customer arranges an independent cab to avoid trip disruption, CompareMyTrip may reimburse up to 150% of the eligible replacement cab bill (subject to a maximum cap of ₹3,000, unless otherwise specified in the booking confirmation) upon submission of a valid invoice/receipt."
      },
      {
        "t": "h",
        "level": 3,
        "text": "9. Late Private Sightseeing Pickup"
      },
      {
        "t": "p",
        "text": "For an eligible private sightseeing transfer delayed by more than 20 minutes beyond the confirmed pickup time (subject to verification), CompareMyTrip will refund 100% of the applicable transfer amount, capped at ₹2,000."
      },
      {
        "t": "h",
        "level": 3,
        "text": "10. Shared (SIC) Transfer Delayed by Other Passengers"
      },
      {
        "t": "p",
        "text": "Shared Seat-in-Coach (SIC) transfers include a standard operational waiting buffer of approximately 30–40 minutes. Where a delay caused solely by other passengers exceeds this waiting buffer:"
      },
      {
        "t": "ul",
        "items": [
          "Delay exceeding 30 minutes beyond the buffer: compensation of up to ₹500 may apply.",
          "Delay exceeding 1 hour beyond the buffer: compensation of up to ₹1,000 may apply."
        ]
      },
      {
        "t": "p",
        "text": "Delays due to traffic, weather, road closures, or government restrictions are excluded."
      },
      {
        "t": "h",
        "level": 3,
        "text": "11. Hotel Cannot Locate Holiday Booking"
      },
      {
        "t": "p",
        "text": "If an eligible confirmed holiday booking cannot be located by the hotel upon arrival, CompareMyTrip will immediately intervene. Where appropriate and subject to availability, we may arrange an upgrade of up to 150% of the original room cost or ₹15,000, whichever is lower, or an alternative hotel of a similar category."
      },
      {
        "t": "h",
        "level": 3,
        "text": "12. Sightseeing Tickets Missing or Delayed"
      },
      {
        "t": "ul",
        "items": [
          "Ticket not provided: Refund of 100% of the ticket amount plus additional compensation of up to 50% of the ticket amount (total additional compensation capped at ₹15,000).",
          "Ticket provided after 45 minutes: Replacement/free ticket where reasonably possible, or a full refund of the applicable ticket amount.",
          "Ticket provided within 5–45 minutes after scheduled time: Lower of ₹1,000 or 50% of the applicable ticket amount."
        ]
      },
      {
        "t": "h",
        "level": 3,
        "text": "13. Hotel Health, Safety or Room-Category Issues"
      },
      {
        "t": "p",
        "text": "For material health/safety concerns or incorrect room categories, CompareMyTrip will first attempt to resolve the matter with the hotel. Where needed and available, we may arrange a room upgrade of up to 30% of the original room cost or a similar-category alternative hotel. Where unforeseen circumstances prevent either, CompareMyTrip may offer complimentary sightseeing, an upgraded vehicle category, or a complimentary meal (up to 20% of the applicable booking amount)."
      },
      {
        "t": "h",
        "level": 3,
        "text": "14. Confirmed Meal Not Provided"
      },
      {
        "t": "p",
        "text": "Where a confirmed meal included in an eligible booking is not provided, CompareMyTrip will liaise with the hotel/supplier to provide meal coupons or arrange the next available meal at the hotel."
      },
      {
        "t": "h",
        "level": 3,
        "text": "15. Vehicle in Poor Condition"
      },
      {
        "t": "p",
        "text": "If a provided vehicle is materially below the agreed standard, CompareMyTrip will attempt to arrange a replacement or higher-category vehicle for the next applicable transfer/travel day. If unavailable due to unforeseen circumstances, a complimentary meal coupon may be provided as a goodwill remedy."
      },
      {
        "t": "h",
        "level": 3,
        "text": "16. Driver Misbehaviour"
      },
      {
        "t": "p",
        "text": "CompareMyTrip expects professional conduct from all drivers. In the event of inappropriate, abusive, threatening, or materially unprofessional behaviour, customers should immediately report the incident so we can arrange a replacement driver for the remaining trip. In immediate safety emergencies, move to a safe location and contact local emergency authorities first."
      },
      {
        "t": "h",
        "level": 2,
        "text": "PART C — TRUST GUARANTEE CONDITIONS & CLAIMS"
      },
      {
        "t": "h",
        "level": 3,
        "text": "17. Eligible Bookings & Booking-Specific Terms"
      },
      {
        "t": "p",
        "text": "Trust Guarantee benefits apply only to bookings expressly marked as Trust Guarantee Eligible at the time of booking. Benefit limits may vary by destination, package, or supplier as communicated in your booking confirmation."
      },
      {
        "t": "h",
        "level": 3,
        "text": "18. Customer Responsibility & Claim Submission Window"
      },
      {
        "t": "p",
        "text": "To claim a Trust Guarantee benefit, the customer must:"
      },
      {
        "t": "ul",
        "items": [
          "Notify CompareMyTrip immediately during the trip (or as soon as reasonably possible) before independently booking alternatives, except where immediate action is necessary for safety;",
          "Submit the formal claim with supporting documents within 72 hours of the incident (or within 7 days of trip completion, whichever is earlier) to support@comparemytrip.in;",
          "Provide booking reference, valid invoices/receipts, photographs/videos, supplier messages, and pickup timestamps as reasonably requested;",
          "Cooperate with verification and take reasonable steps to minimise avoidable losses."
        ]
      },
      {
        "t": "p",
        "text": "Submitting false, altered, or misleading documents will result in immediate rejection of the claim and may lead to legal action."
      },
      {
        "t": "h",
        "level": 3,
        "text": "19. Claim Review, Payout Timeline & No Double Recovery"
      },
      {
        "t": "p",
        "text": "Verified claims will be reviewed within 7 business days, and approved reimbursements or compensations will be processed to the customer's original payment method (or bank transfer) within 7 to 10 business days of approval. No duplicate compensation is payable for the same incident; any refund or credit already received from the supplier will be adjusted accordingly."
      },
      {
        "t": "h",
        "level": 3,
        "text": "20. Not Travel Insurance & Limitation of Benefits"
      },
      {
        "t": "p",
        "text": "The CompareMyTrip Trust Guarantee is a contractual customer-service benefit programme and is NOT travel, medical, or personal accident insurance. Customers are encouraged to purchase separate travel insurance. Benefits are capped at the amounts stated in this policy and do not cover consequential or indirect losses. Nothing in this policy excludes mandatory statutory consumer rights under Indian law."
      },
      {
        "t": "h",
        "level": 3,
        "text": "21. Exclusions, Peak Dates & Force Majeure"
      },
      {
        "t": "p",
        "text": "Trust Guarantee benefits do not apply to issues arising primarily from:"
      },
      {
        "t": "ul",
        "items": [
          "Natural disasters, severe weather, floods, landslides, earthquakes, or other force majeure events;",
          "Government orders, border/airport/road/forest closures, civil unrest, war, or strikes outside CompareMyTrip's control;",
          "Peak dates and exceptional periods (including Diwali, Christmas, 20 December–5 January, New Year, Chinese New Year, national holidays, and major destination festivals), unless expressly covered on the booking confirmation;",
          "Voluntary changes made by the customer before or during the trip, customer no-show, wrong pickup location, or incorrect booking details;",
          "Personal preferences where the confirmed service was delivered as contracted, or services not included in the booking."
        ]
      },
      {
        "t": "h",
        "level": 3,
        "text": "22. Relationship with Cancellation Policy & Amendments"
      },
      {
        "t": "p",
        "text": "Trust Guarantee benefits are separate from the CompareMyTrip Cancellation & Refund Policy and do not automatically make a booking refundable. CompareMyTrip may modify or discontinue the Trust Guarantee for future bookings; confirmed benefits for existing bookings will continue to be honoured."
      },
      {
        "t": "h",
        "level": 3,
        "text": "23. Contact & Grievance Redressal"
      },
      {
        "t": "p",
        "text": "**CompareMyTrip Support & Claims Desk:** support@comparemytrip.in | Phone/WhatsApp: 080 6927 7012 / +91 95359 76868\n**Grievance Officer:** Mr. Lingaraju Gowda | Email: raju.gowda@comparemytrip.in\n**Address:** CompareMyTrip, WorkFlo, Ranka Junction, #224, 3rd Floor, Old Madras Road, K R Puram, Bengaluru, KAR 560016\n**Website:** www.comparemytrip.in"
      },
      {
        "t": "p",
        "text": "End of CompareMyTrip Trust Guarantee"
      }
    ]
  },
  "dataProtection": {
    "eyebrow": "COMPAREMYTRIP",
    "title": "DATA PROTECTION & PERSONAL DATA GOVERNANCE FRAMEWORK (DPDP ACT, 2023)",
    "subtitle": null,
    "source": "docs/terms/COMPAREMYTRIP DPDP Act Policy.docx",
    "blocks": [
      {
        "t": "p",
        "text": "**Document Type:** Internal Data Protection & DPDP Act Governance Framework\n**Organisation / Brand:** CompareMyTrip\n**Legal Entity:** COMPAREMYTRIP (Proprietorship of Mr. Lingaraju Gowda | GSTIN: 29ACWPL4818K1ZR)\n**Registered Office:** WorkFlo, Ranka Junction, #224, 3rd Floor, Old Madras Road, K R Puram, Bengaluru, KAR 560016\n**Effective Date:** 31/03/2026   |   **Last Updated:** 22/12/2026   |   **Version:** 1.1\n**Document Owner:** Mr. Lingaraju Gowda, Founder & Proprietor\n**Approved By:** Mr. Lingaraju Gowda, Founder & Proprietor\n**Review Frequency:** At least annually and whenever applicable law, technology, products, suppliers or data-processing activities materially change."
      },
      {
        "t": "h",
        "level": 2,
        "text": "1. PURPOSE"
      },
      {
        "t": "p",
        "text": "This Data Protection & Personal Data Governance Framework (\"Framework\") establishes the principles, policies, procedures, responsibilities and controls that CompareMyTrip follows when collecting, processing, storing, sharing, protecting and deleting personal data under India's Digital Personal Data Protection (DPDP) Act, 2023 and applicable rules."
      },
      {
        "t": "p",
        "text": "The Framework is designed to help CompareMyTrip:"
      },
      {
        "t": "ul",
        "items": [
          "Process personal data lawfully, fairly and transparently.",
          "Collect only personal data reasonably necessary for identified purposes (Data Minimisation).",
          "Provide clear, accessible privacy notices.",
          "Obtain, record and manage free, specific, informed and unambiguous consent.",
          "Enable statutory rights of Data Principals (access, correction, erasure, withdrawal, grievance redressal, and nomination).",
          "Protect personal data against unauthorised access, loss, misuse, alteration or disclosure.",
          "Manage third-party Data Processors and travel suppliers contractually.",
          "Respond to and report personal-data breaches within statutory timelines.",
          "Establish clear data-retention and deletion practices.",
          "Maintain audit-ready records and accountability."
        ]
      },
      {
        "t": "h",
        "level": 2,
        "text": "2. SCOPE"
      },
      {
        "t": "p",
        "text": "This Framework applies to all personal data processed by CompareMyTrip through:"
      },
      {
        "t": "h",
        "level": 3,
        "text": "2.1 Website & Digital Properties"
      },
      {
        "t": "ul",
        "items": [
          "www.comparemytrip.in",
          "Booking pages, enquiry forms, contact forms",
          "Account and login systems",
          "Cookies, analytics and tracking technologies"
        ]
      },
      {
        "t": "h",
        "level": 3,
        "text": "2.2 Mobile Applications"
      },
      {
        "t": "ul",
        "items": [
          "Android application and future CompareMyTrip mobile applications"
        ]
      },
      {
        "t": "h",
        "level": 3,
        "text": "2.3 Customer Communication Channels"
      },
      {
        "t": "ul",
        "items": [
          "WhatsApp Business & Meta Business tools",
          "AI-assisted customer-support and lead-qualification systems",
          "Email, SMS, RCS, Telephone, Website chat and social-media messaging"
        ]
      },
      {
        "t": "h",
        "level": 3,
        "text": "2.4 Travel Services"
      },
      {
        "t": "ul",
        "items": [
          "Flight bookings, hotel bookings and holiday packages",
          "Sunrise treks, weekend treks, monsoon and forest treks",
          "Transportation, visa assistance, travel insurance (where applicable), activities and sightseeing"
        ]
      },
      {
        "t": "h",
        "level": 3,
        "text": "2.5 Internal Systems"
      },
      {
        "t": "ul",
        "items": [
          "CRM, booking, accounting, customer-support, marketing, cloud storage, email, employee and payment systems"
        ]
      },
      {
        "t": "h",
        "level": 2,
        "text": "3. CORE DATA PROTECTION PRINCIPLE"
      },
      {
        "t": "p",
        "text": "**Collect what we need, use it for a clear purpose, protect it appropriately, retain it only for as long as necessary, and delete it when it is no longer required.**"
      },
      {
        "t": "h",
        "level": 2,
        "text": "4. DATA CATEGORIES"
      },
      {
        "t": "p",
        "text": "Depending on the service requested, CompareMyTrip processes:"
      },
      {
        "t": "p",
        "text": "**4.1 Identity Information:** Full name, date of birth, age, gender (where required), nationality (where required), and government identification information."
      },
      {
        "t": "p",
        "text": "**4.2 Contact Information:** Mobile number, WhatsApp number, email address, residential/correspondence address, and emergency contact information."
      },
      {
        "t": "p",
        "text": "**4.3 Travel Information:** Destination, travel dates, passenger details, hotel/room/flight/activity/trek preferences, transportation requirements, and booking history."
      },
      {
        "t": "p",
        "text": "**4.4 Passport & Immigration Information:** Passport number, issue/expiry dates, passport copy, visa application and immigration documentation—collected strictly where necessary for international travel or visa services."
      },
      {
        "t": "h",
        "level": 2,
        "text": "5. PAYMENT INFORMATION"
      },
      {
        "t": "p",
        "text": "CompareMyTrip processes transaction references (Transaction ID, payment status, amount, method, gateway reference, refund status). CompareMyTrip strictly prohibits requesting or storing ATM PINs, UPI PINs, banking passwords, Card PINs, or OTPs via WhatsApp, email, phone, chat, or AI support."
      },
      {
        "t": "h",
        "level": 2,
        "text": "6. PURPOSE LIMITATION & DATA MINIMISATION"
      },
      {
        "t": "table",
        "rows": [
          [
            "Personal Data",
            "Purpose"
          ],
          [
            "Name",
            "Customer identification and booking"
          ],
          [
            "Mobile / WhatsApp number",
            "Booking, operational alerts and service communication"
          ],
          [
            "Email address",
            "Booking confirmation, invoices and communication"
          ],
          [
            "Passport / Visa information",
            "International travel, airline or visa requirements"
          ],
          [
            "Date of birth",
            "Airline, visa, hotel or travel eligibility"
          ],
          [
            "Emergency contact",
            "Trek and travel operational safety"
          ],
          [
            "Payment reference",
            "Payment reconciliation and GST/accounting records"
          ],
          [
            "Booking history",
            "Customer support and booking management"
          ],
          [
            "Website activity / Cookies",
            "Security, analytics and website improvement"
          ],
          [
            "Marketing preference",
            "Promotional communication (explicit opt-in only)"
          ]
        ]
      },
      {
        "t": "h",
        "level": 2,
        "text": "7. PRIVACY NOTICE & CONSENT MANAGEMENT"
      },
      {
        "t": "p",
        "text": "Under Section 6 of the DPDP Act, 2023, CompareMyTrip collects personal data on the basis of free, specific, informed, unconditional, and unambiguous consent (or permitted legitimate uses). Pre-ticked marketing checkboxes are prohibited."
      },
      {
        "t": "p",
        "text": "Recommended Website & Checkout Consent Structure:"
      },
      {
        "t": "ul",
        "items": [
          "Terms & Conditions: [ ] I have read and agree to the CompareMyTrip Terms & Conditions and Cancellation & Refund Policy.",
          "Privacy Notice & Service Updates: [ ] I acknowledge the CompareMyTrip Privacy Notice and authorize CompareMyTrip to contact me via SMS, RCS, WhatsApp, Email, and phone regarding my enquiry or booking.",
          "Marketing (Optional / Unticked): [ ] I would like to receive promotional travel offers, trek updates, and discounts from CompareMyTrip via WhatsApp, SMS, RCS, or Email."
        ]
      },
      {
        "t": "p",
        "text": "Consent records (customer identifier, timestamp, wording/version, purpose, channel, status, withdrawal date) must be logged and maintained. Withdrawal of consent must be as easy as giving consent (e.g., replying 'STOP' on WhatsApp or emailing support@comparemytrip.in)."
      },
      {
        "t": "h",
        "level": 2,
        "text": "8. DATA PRINCIPAL RIGHTS & REQUEST WORKFLOW"
      },
      {
        "t": "p",
        "text": "Data Principals may exercise rights of access, correction, updating, erasure, withdrawal of consent, grievance redressal, and nomination by contacting:"
      },
      {
        "t": "p",
        "text": "**Privacy & Grievance Officer:** Mr. Lingaraju Gowda (Founder & Proprietor)\n**Email:** raju.gowda@comparemytrip.in / support@comparemytrip.in\n**Phone:** +91 95359 76868 / 080 6927 7012"
      },
      {
        "t": "p",
        "text": "Workflow: Customer Request → Identity Verification → Request Logging → Data Identification → Legal/Retention Assessment → Action → Documentation → Response (target: within 15 working days; statutory maximum: 90 days under DPDP Rules)."
      },
      {
        "t": "h",
        "level": 2,
        "text": "9. DATA SHARING, PROCESSORS & INTERNATIONAL TRANSFERS"
      },
      {
        "t": "p",
        "text": "Personal data is shared only on a need-to-know basis with airlines, hotels, resorts, DMCs, trek operators, transport providers, forest/government authorities, visa partners, payment gateways, and cloud/WhatsApp technology providers. Contracts with high-risk Data Processors must include purpose limitation, confidentiality, security safeguards, sub-processor controls, breach notification, and deletion obligations. International transfers for overseas travel bookings are conducted strictly to fulfil requested travel services and in compliance with Indian law."
      },
      {
        "t": "h",
        "level": 3,
        "text": "9.1 Data Processor Register"
      },
      {
        "t": "table",
        "rows": [
          [
            "Provider Category",
            "Data Processed",
            "Purpose",
            "Risk Level"
          ],
          [
            "Payment Gateway (e.g., Razorpay)",
            "Transaction data & billing details",
            "Payment processing & refunds",
            "Medium"
          ],
          [
            "WhatsApp / Meta Business API",
            "Phone, messages & enquiries",
            "Customer support & alerts",
            "High"
          ],
          [
            "CRM & Booking Systems",
            "Customer & itinerary data",
            "Sales, operations & service",
            "High"
          ],
          [
            "Hotel & Flight APIs / Suppliers",
            "Traveller & passport details",
            "Hotel & flight bookings",
            "High"
          ],
          [
            "Visa Processing Partners",
            "Passport & visa documents",
            "Visa application coordination",
            "High"
          ],
          [
            "Analytics Providers",
            "IP, cookies & usage data",
            "Website analytics & performance",
            "Medium"
          ]
        ]
      },
      {
        "t": "h",
        "level": 2,
        "text": "10. DATA RETENTION & DELETION SCHEDULE"
      },
      {
        "t": "table",
        "rows": [
          [
            "Data Category",
            "Retention & Deletion Standard"
          ],
          [
            "Enquiry data",
            "Until enquiry closure plus approved business retention period"
          ],
          [
            "Booking records & security logs",
            "Minimum 1 year (or longer as required by law/disputes)"
          ],
          [
            "Invoices & accounting records",
            "Up to 8 years (Income Tax Act, 1961 & GST compliance)"
          ],
          [
            "Passport & visa copies",
            "Securely purged after trip/verification completion unless legally required"
          ],
          [
            "Marketing consent & opt-out logs",
            "Retained as required to demonstrate compliance and suppress outreach"
          ],
          [
            "Inactive customer accounts",
            "Erased after 3 years of inactivity unless legal hold applies"
          ]
        ]
      },
      {
        "t": "h",
        "level": 2,
        "text": "11. SECURITY, WHATSAPP & AI GOVERNANCE"
      },
      {
        "t": "ul",
        "items": [
          "Technical Safeguards: Encryption (HTTPS/TLS), role-based access control (RBAC), least-privilege access, strong passwords, MFA, and periodic access reviews.",
          "Passport & Visa Security: Stored only in approved business systems; never saved on personal devices or sent to personal email accounts.",
          "WhatsApp & AI Support Restrictions: Staff and AI chatbots must never request OTPs, PINs, or passwords. AI systems must not independently guarantee bookings, refunds, visa approvals, or alter contractual terms.",
          "AI Disclosure Notice: Customers interacting with automated flows should see a clear notice that AI responses are informational and not final booking/refund confirmations unless confirmed by an authorised CompareMyTrip representative.",
          "Children's Data (Section 9, DPDP Act): Bookings involving minors require verifiable consent from a parent or lawful guardian. Tracking, profiling, or targeted ads aimed at children are prohibited."
        ]
      },
      {
        "t": "h",
        "level": 2,
        "text": "12. PERSONAL DATA BREACH RESPONSE & NOTIFICATION"
      },
      {
        "t": "p",
        "text": "Suspected breaches must be immediately escalated to Mr. Lingaraju Gowda (raju.gowda@comparemytrip.in | +91 95359 76868). Response follows 7 steps: Detect → Report → Contain → Assess → Notify → Remediate → Review."
      },
      {
        "t": "p",
        "text": "Statutory Notification: In accordance with the DPDP Act, 2023 and Rule 7 of the DPDP Rules, confirmed personal-data breaches must be reported to the Data Protection Board of India without delay (with a detailed report within 72 hours) and affected Data Principals must be notified with relevant details and recommended protective actions. All incidents must be recorded in the internal Breach Register."
      },
      {
        "t": "h",
        "level": 2,
        "text": "13. EMPLOYEE RESPONSIBILITIES & LEGAL HIERARCHY"
      },
      {
        "t": "p",
        "text": "Employees and contractors are bound by confidentiality obligations, must complete annual privacy training, and must not export customer lists, upload customer documents to unapproved AI tools, or use personal devices/emails for customer data. Where any provision conflicts with applicable law, the DPDP Act, 2023 and Indian law prevail."
      },
      {
        "t": "h",
        "level": 2,
        "text": "14. MANAGEMENT APPROVAL & VERSION CONTROL"
      },
      {
        "t": "p",
        "text": "**Approved By:** Mr. Lingaraju Gowda\n**Designation:** Founder & Proprietor, CompareMyTrip\n**Date:** 22/12/2026\n**Signature:** __________________________________"
      },
      {
        "t": "table",
        "rows": [
          [
            "Version",
            "Date",
            "Summary of Changes",
            "Approved By"
          ],
          [
            "1.0",
            "31/03/2026",
            "Initial Data Protection Framework",
            "Draft"
          ],
          [
            "1.1",
            "22/12/2026",
            "Inserted legal entity, office, GSTIN, Grievance Officer details, DPDP Act 72-hr breach reporting, statutory retention periods, and refined TRAI/consent checkboxes",
            "Mr. Lingaraju Gowda"
          ]
        ]
      },
      {
        "t": "p",
        "text": "END OF COMPAREMYTRIP DATA PROTECTION & PERSONAL DATA GOVERNANCE FRAMEWORK"
      }
    ]
  }
} satisfies Record<string, LegalDocument>;
