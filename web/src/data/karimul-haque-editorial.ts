export interface EditorialSection {
  heading: string;
  paragraphs: string[];
}

export interface FullEditorialData {
  title: string;
  subtitle: string;
  location: string;
  category: string;
  recognition: string;
  readButtonLabel: string;
  verifiedBadgeLabel: string;
  sourcesHeading: string;
  sections: EditorialSection[];
  editorialNote: string;
  references: { title: string; url: string; publisher: string }[];
}

export const KARIMUL_HAQUE_EDITORIAL: FullEditorialData = {
  title: "Karimul Haque: The Man Who Became an Ambulance When His Village Had None",
  subtitle:
    "An extraordinary story of a tea garden worker who challenged rural healthcare inequality with a motorcycle, while struggling with poverty, public ridicule, personal illness and dreams that money alone could not fulfil.",
  location: "Dhalabari, Jalpaiguri, West Bengal, India",
  category: "Healthcare Accessibility · Community Healthcare · Social Impact",
  recognition: "Padma Shri, 2017",
  readButtonLabel: "Read Full Editorial (12 Chapters)",
  verifiedBadgeLabel: "Source-Verified Editorial",
  sourcesHeading: "Verified Primary Sources & Attribution",
  sections: [
    {
      heading: "1. Before the world knew him as Ambulance Dada",
      paragraphs: [
        "There are people whose names become famous because of what they achieve. And then there are people whose stories become important because of the problems they reveal.",
        "Karimul Haque, popularly known as Ambulance Dada, belongs to the second category as much as the first. He came from Dhalabari, a village in the Jalpaiguri district of West Bengal, in the Dooars region. His life was not initially associated with awards, national recognition or public attention. He was a working man whose livelihood depended on physical labour and whose community faced considerable difficulties accessing healthcare.",
        "In rural communities, a medical emergency is not always followed by immediate medical attention. Sometimes, the first challenge is simply reaching a hospital. For families living in remote areas, distance, poor roads, limited transportation and financial difficulties can turn an ordinary medical emergency into a desperate situation.",
        "Karimul understood this problem through one of the most painful experiences of his life. In 1991, according to an Al Jazeera report, his mother, Jafaran Nesa, became critically ill during the night. His family desperately tried to arrange transportation to take her to a hospital. They approached neighbours, hoping someone would help them arrange a vehicle. But they could not secure transportation in time. His mother died.",
        "Other accounts, including the Infosys Foundation's institutional report, place the incident in 1995. The exact year therefore needs further verification. What remains consistent across the accounts is the central tragedy: his family could not arrange an ambulance when his mother needed medical attention.",
        "For Karimul, this was not simply a family tragedy. It became the beginning of a lifelong question: What happens to people who need medical treatment but cannot reach a hospital? He decided that other families should not have to experience the same helplessness."
      ]
    },
    {
      heading: "2. An idea that initially invited laughter",
      paragraphs: [
        "Karimul did not have the financial resources to establish an ambulance service. He did not own a hospital. He did not have a fleet of vehicles or the backing of a large healthcare organisation. He had an ordinary motorcycle and a determination to help people.",
        "The idea of using a motorcycle to transport critically ill patients was unconventional. Initially, some people laughed at him. In an interview reported by Hindustan Times in December 2016, Karimul recalled that people initially thought he was either mentally disturbed or attempting to attract attention. He also recalled that people laughed at his initiative.",
        "Imagine attempting something that nobody around you considers practical, spending your limited earnings on it, and then having people question your intentions. There was no guarantee that the idea would succeed, no assurance of financial assistance, and no certainty that the people he wanted to help would even accept the idea. Yet he continued.",
        "An incident involving a colleague named Azizul helped strengthen his belief in the idea. When Azizul collapsed while working, Karimul used a motorcycle to transport him to Jalpaiguri Sadar Hospital. The journey reportedly covered approximately 50 kilometres. Azizul survived.",
        "That experience demonstrated to Karimul that even an imperfect transportation solution could make a meaningful difference when conventional transportation was unavailable. His motorcycle gradually became a familiar sight in the surrounding villages. But public acceptance did not make the work financially sustainable."
      ]
    },
    {
      heading: "3. The cost of helping people when you are poor yourself",
      paragraphs: [
        "One of the most revealing aspects of Karimul's story is his financial situation. In 2016, Hindustan Times reported that he earned approximately ₹4,000 per month working at a tea garden. According to the same report, he spent around half his salary on fuel and medicines for people who needed assistance.",
        "A separate 2017 field report by the People's Archive of Rural India documented the financial sacrifices involved in maintaining his service. He was not running a professionally funded ambulance operation. He was trying to maintain an emergency service while supporting his own family—paying for food, household expenses, children's needs, loans, and motorcycle-related expenses.",
        "The public saw a man helping patients. What was less visible was the personal financial burden behind every journey. This is an important distinction between celebrating charity and understanding its cost.",
        "Karimul's commitment was extraordinary. But a healthcare system should not depend on an individual sacrificing his family's financial security to provide basic emergency transportation. His contribution deserves appreciation. The conditions that made such a contribution necessary deserve scrutiny."
      ]
    },
    {
      heading: "4. When one motorcycle became a lifeline for an entire community",
      paragraphs: [
        "Karimul's service gradually extended beyond his immediate village. Reports from the period describe his work benefiting people across approximately 20 villages in and around Dhalabari. He transported sick and injured people to hospitals without charging them, travelling through difficult rural roads, forests and remote areas, sometimes during the night and in challenging weather.",
        "He also began organising health camps in tribal areas after recognising that emergency transportation alone could not address every healthcare problem. His motorcycle was eventually upgraded through support from Bajaj Auto, which provided a specially adapted vehicle with a patient-carrying sidecar.",
        "In 2017, the Government of India awarded him the Padma Shri in recognition of his social work. His story began reaching audiences far beyond North Bengal. However, becoming nationally recognised did not mean that the underlying healthcare problems had disappeared."
      ]
    },
    {
      heading: "5. The limitations of being a one-man emergency service",
      paragraphs: [
        "There is a difficult reality behind the popularity of the Ambulance Dada story. One person cannot be available everywhere at once. If Karimul was already transporting a patient, another family might have to wait. If the road was inaccessible, his motorcycle could not always reach the destination. If the medical emergency required advanced equipment, transportation alone could not guarantee survival.",
        "In reporting published by The Telegraph in 2021, Karimul described the difficulties of responding to every request for help. There were times when people became upset because he could not reach them while he was already attending to another patient.",
        "A reliable emergency healthcare system requires trained personnel, accessible ambulances, communication infrastructure, roads, referral networks and adequately equipped medical facilities. Karimul could offer a remarkable service; he could not replace all these systems. The inability to save every patient is not proof that his work failed—it is a reminder that emergency healthcare involves much more than one person's willingness to help."
      ]
    },
    {
      heading: "6. The day his motorcycle could not overcome a broken bridge",
      paragraphs: [
        "One of the most revealing incidents occurred in September 2021. Karimul was transporting a patient when the journey was obstructed near the Chel River. The available bamboo bridge was inadequate for the motorcycle and the patient, preventing him from completing the journey to Malbazar Super Speciality Hospital using that route.",
        "His frustration was directed towards the wider infrastructure problem. He questioned why villagers who paid taxes still lacked proper transportation infrastructure. People often celebrate individuals who find creative solutions to public problems, but those individuals should not be expected to compensate indefinitely for inadequate public infrastructure.",
        "A motorcycle can help overcome a narrow road; it cannot replace a proper bridge. A volunteer can transport a patient; he cannot independently build a reliable rural emergency medical network. A person's determination can inspire a community, but it cannot substitute for the responsibility of public institutions."
      ]
    },
    {
      heading: "7. The man helping others also struggled to afford his own treatment",
      paragraphs: [
        "Perhaps the most emotionally difficult chapter of Karimul's journey came in 2019. After receiving the Padma Shri in 2017, he was still facing considerable financial difficulties. In August 2019, Press Trust of India reported that he was suffering from an eye condition affecting binocular vision. The treatment required monthly injections, reportedly costing approximately ₹12,000. He publicly acknowledged that he could not afford the expenses.",
        "The L V Prasad Eye Institute subsequently reported that it had treated Karimul for an eye condition identified as idiopathic choroidal neovascular membrane—abnormal blood-vessel growth in the retina causing bleeding and swelling—and offered him medical care.",
        "This episode reminds us that people who help others are not immune to illness, financial difficulties or vulnerability. A social worker is also a person with personal healthcare needs. Recognition cannot replace affordable healthcare, and gratitude cannot pay medical bills."
      ]
    },
    {
      heading: "8. The hospital dream: when good intentions encounter financial reality",
      paragraphs: [
        "Karimul eventually realised that transporting patients was only one part of the problem. If people could receive medical attention closer to their homes, they might not always have to undertake long journeys to distant hospitals. He dedicated approximately 0.88 acres of his land to the hospital project, known as Karim ul Hak Manobseva Sadan Society Hospital.",
        "In 2019, PTI reported that Karimul had received ₹3.27 lakh from a former Jalpaiguri MP towards the project and was seeking additional support. By the time the Infosys Foundation documented the initiative in its 2020–21 annual report, the ground floor had been completed, though financial constraints had halted further construction and equipment procurement. Construction of the first floor later resumed with the Foundation's grant and public fundraising support.",
        "Completing a building and establishing an operational hospital are two very different achievements—requiring qualified medical professionals, equipment, electricity, medicines, and sustainable operational funding."
      ]
    },
    {
      heading: "9. Recognition, royalties and the question of who benefits from an inspirational story",
      paragraphs: [
        "Karimul's life has inspired books and a film adaptation. His authorised biography, Bike Ambulance Dada, was written by Biswajit Jha and published by Penguin Random House India, and his story has also been adapted into a film starring actor-producer Dev.",
        "However, in December 2026, a controversy emerged regarding the financial recognition associated with the biography and the upcoming film. A report published by Uttar Banga Sambad on December 16, 2026, quoted Karimul as alleging that he had received only ₹25,000 in book royalties, had not received money from a separate Malayalam-language edition, and raised questions about the use of his photograph on the book cover. The author, Biswajit Jha, disputed aspects of the allegations, stating that he had not received all the payments from the publisher either and would settle Karimul's dues when received, maintaining that relevant permissions had been obtained.",
        "These are reported allegations and responses, not independently established findings of wrongdoing. Nevertheless, the controversy raises an important question: when an ordinary person's difficult life becomes a book, a film or a widely consumed inspirational story, how should the financial and moral benefits be shared? A person's life should not become valuable to others only because it can be converted into a commercial product."
      ]
    },
    {
      heading: "10. The man behind the public recognition is also vulnerable",
      paragraphs: [
        "In January 2026, reports emerged that Karimul had suffered a cardiac emergency and was admitted to a private hospital in Kolkata. Anandabazar Patrika reported that a pacemaker had been implanted and that his condition had improved following treatment.",
        "He is not an inexhaustible public resource. He is not simply Ambulance Dada. He is a human being who has experienced loss, financial insecurity, illness, disappointment and the limitations of his own physical capacity. The people who spend their lives helping others also need healthcare, financial security, dignity and support."
      ]
    },
    {
      heading: "11. What Karimul Haque's story reveals about rural healthcare in India",
      paragraphs: [
        "Geographical accessibility: A hospital may exist, but that does not guarantee that a person in a remote village can reach it in an emergency.",
        "Financial accessibility: Transportation, treatment and medicines can become unaffordable for families already struggling to meet basic needs.",
        "Emergency infrastructure: A healthcare system needs functioning ambulances, trained emergency responders, roads and bridges, not just hospitals.",
        "Healthcare equity: A person's geographical location or economic circumstances should not determine whether they can access timely medical attention. Karimul's motorcycle became a symbol of what one person could accomplish with limited resources—and a reminder of what communities should not have to live without."
      ]
    },
    {
      heading: "12. Beyond inspiration: what should society learn?",
      paragraphs: [
        "There is a tendency to celebrate people like Karimul by calling them heroes. Sometimes the word hero makes us forget the responsibilities of the institutions surrounding that person.",
        "When a village has to depend on one individual's motorcycle to transport critically ill patients, we should ask why the village lacks adequate emergency transportation. When a social worker spends half of a modest salary on helping patients, we should ask why the service cannot receive sustainable support. When someone who spent years helping others struggles to afford personal medical treatment, we should ask whether our healthcare system adequately protects those who serve society.",
        "Karimul Haque's journey is extraordinary precisely because it was never easy. An honest account of a person's life—preserving achievements alongside setbacks, financial insecurity, and systemic gaps—is far more valuable than a generic inspirational narrative."
      ]
    },
    {
      heading: "Conclusion: He became the ambulance his village did not have",
      paragraphs: [
        "Karimul Haque did not begin with a grand institution or a large financial investment. He began with a personal tragedy and a simple decision: he would try to help people who might otherwise be unable to reach a hospital.",
        "We should celebrate Karimul Haque. But we should also work towards a society where nobody has to become an Ambulance Dada simply because their community does not have an ambulance. Healthcare should not depend on the extraordinary sacrifice of an ordinary individual—it should be accessible, reliable and dignified for everyone."
      ]
    }
  ],
  editorialNote:
    "UltimateHealth — Minimal Information. Real Information. This editorial is based on published interviews, institutional reports and news coverage. Historical figures and personal accounts are attributed to their respective sources. Reported allegations are presented as allegations, not established facts. This article does not constitute a medical assessment of the individuals discussed.",
  references: [
    { title: "India's Ambulance Dada", url: "https://www.aljazeera.com/features/2017/10/16/indias-ambulance-dada", publisher: "Al Jazeera (2017)" },
    { title: "How North Bengal's Bike Ambulance Dada Is Saving Lives", url: "https://www.hindustantimes.com/kolkata/how-north-bengal-s-bike-ambulance-dada-is-saving-lives/story-66aVHiLbElBP46hKVMovNJ.html", publisher: "Hindustan Times (2016)" },
    { title: "West Bengal's Ambulance Man Battles Eye Ailment", url: "https://www.business-standard.com/amp/article/pti-stories/west-bengal-s-ambulance-man-battles-eye-ailment-119081900946_1.html", publisher: "Business Standard / PTI (2019)" },
    { title: "Treating the Bike-Ambulance-Dada", url: "https://www.lvpei.org/news/treating-the-bike-ambulance-dada/", publisher: "L V Prasad Eye Institute (2019)" },
    { title: "Infosys Foundation Annual Report 2020–21", url: "https://www.infosys.com/infosys-foundation/about/reports/documents/infosys-foundation-report-2020-21.pdf", publisher: "Infosys Foundation (2020–21)" },
    { title: "The Story of a Tea-Labourer's Journey", url: "https://www.penguin.co.in/the-story-of-a-tea-laborer-and-his-path-breaking-journey/", publisher: "Penguin Random House India (2021)" },
    { title: "Karimul's Cardiac Emergency & Pacemaker Treatment", url: "https://www.anandabazar.com/entertainment/actor-mp-dev-visit-bike-ambulance-dada-karimul-hauque-after-pacemaker-implantation-dgtl/cid/1660906", publisher: "Anandabazar Patrika (Jan 2026)" },
    { title: "Biography Royalty & Credit Controversy", url: "https://uttarbangasambad.com/bike-ambulance-dada-bike-ambulance-dada-controversy-over-author-credit-karimul-haque-reaction/", publisher: "Uttar Banga Sambad (Dec 2026)" },
    { title: "Film Trailer & Karimul's Latest Public Appearance", url: "https://www.telegraphindia.com/amp/west-bengal/dev-visits-ambulance-dada-in-jalpaiguri-unveils-trailer-of-film-on-karimul-haque-prnt/cid/2194917", publisher: "The Telegraph (Dec 2026)" }
  ]
};
