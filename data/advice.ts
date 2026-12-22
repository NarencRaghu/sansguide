export interface AdvicePerson {
  name: string;
  role: string;
  photo: string | null;
}

export interface AdviceQA {
  q: string;
  a?: string;
}

export interface AdviceSection {
  heading: string;
  person?: AdvicePerson;
  intro?: string;
  qa: AdviceQA[];
}

export interface AdviceTrack {
  slug: string;
  label: string;
  title: string;
  blurb: string;
  sections: AdviceSection[];
}

export const ADVICE_TRACKS: AdviceTrack[] = [
  {
    slug: "program-director",
    label: "From a program director",
    title: "Program director to students",
    blurb:
      "Dr. Germanwala, neurosurgery program director, on what matters on interview day and throughout the match.",
    sections: [
      {
        heading: "Interview day",
        person: {
          name: "Anand V. Germanwala, MD, FAANS",
          role: "Professor & Vice Chair of Education; Residency Program Director; Director, Germanwala Laboratory; Co-director, Center for Cranial Base Surgery; Department of Neurological Surgery, Loyola University Chicago Stritch School of Medicine",
          photo: "/advice/germanwala.jpg",
        },
        qa: [
          {
            q: "What are you hoping to learn about an applicant on interview day?",
            a: "I am already aware of an applicant's accomplishments and CV since I review the applications before interview day. What I don't know is the kind of person he or she is. I want to know how he or she thinks, communicates, handles challenges, treats people, and if this candidate will contribute positively to our department. I am trying to envision what he or she will look like seven years from now. Will he or she be a compassionate physician? Will the candidate be a good colleague? Will he or she be someone I would trust with my patients and enjoy having as a future faculty colleague? I don't expect a candidate to be perfect. In fact, I am more interested in how he or she discusses failures and weaknesses than how the candidate describes accomplishments. Ultimately, I am trying to answer one fundamental question: beyond having the academic ability to become a neurosurgeon, is this someone I would trust, respect, want to teach, and work alongside for the next seven years? I would remind applicants that interview day is not a performance. They should not spend the entire day trying to say what they think the Program Director wants to hear. They should be prepared, be professional, be curious, and most importantly, be themselves. A Program Director is not looking for a perfect applicant. We are looking for someone with the potential to become an exceptional neurosurgeon, outstanding human being, and an excellent reflection of our training program.",
          },
          {
            q: "What qualities tend to make an applicant stand out and rank highly at your program?",
            a: "Certainly, academic performance, research productivity, clinical performance, and letters of recommendation are important. But what often separates one applicant from another is the person behind the application. Every program tends to have a culture, and we try to find candidates that would fit in well with our program. We value high character traits and applicants genuinely interested in our program. We look for intellectual curiosity, integrity, humility, resilience, accountability, and the ability to work as part of a team.",
          },
          {
            q: "What are some common red flags you look for in applications or during interviews?",
            a: "Poor character and poor potential are red flags. Neurosurgery is a long demanding journey. A candidate should be able to discuss everything on his or her CV; however, we are not simply selecting someone who has the highest USMLE score, the most publications, or the most impressive CV. We are selecting someone that we would trust with our patients, want operating alongside us, and feel comfortable having represent our department for the next seven years. Ultimately, we can teach someone how to become a better neurosurgeon. It is much harder to teach someone how to be a good person, a good colleague, and someone with whom others would want to work.",
          },
          {
            q: "How much weight do you generally give to research, Step 2 CK scores, letters of recommendation, and away rotations when evaluating applicants?",
            a: "We are in an era where there are fewer objective metrics. We like to have a comprehensive evaluation of our applicants, and all these parts of a candidate's portfolio are reviewed and analyzed by many people in our department and considered in our evaluation. We sometimes also call the home program and/or letter writers to get an additional understanding of the applicant.",
          },
          {
            q: "How do you view applicants who do not have access to a home neurosurgery program? How about DO students?",
            a: "We certainly understand that applicants come from all different experiences and backgrounds. We want to consider everyone's application to our program. We don't believe that the medical school an applicant attends should define his or her potential as a neurosurgeon. Some students have the advantage of attending institutions with established neurosurgery departments, extensive research infrastructure, and multiple faculty mentors. Others must create those opportunities themselves. We are interested in what an applicant did with the opportunities available to him or her. Did he or she demonstrate initiative? Did he or she seek mentorship? Did he or she find ways to contribute to the field? Did he or she demonstrate the ability to overcome obstacles? We want to select the best future neurosurgeons, not simply the students who had access to the best resources or attended the most prestigious medical schools.",
          },
          {
            q: "How important is a student's fit with your program, and how do you assess that fit?",
            a: "Fit is paramount, but we don't interpret fit as finding someone who looks, thinks, or behaves like everyone else in the department. In fact, we value diversity of backgrounds, experiences, perspectives, personalities. Fit is about shared values and compatible expectations. We want someone who values teamwork, integrity, intellectual curiosity, accountability, mentorship, and patient care. We also believe fit has to work in both directions. Not only are we evaluating the applicant, but the applicant is also evaluating us. He or she needs to feel that our program will provide the training, mentorship, opportunities, and environment in which the candidate can reach his or her full potential. We want to recruit individuals who will be successful here, who will make their co-residents and faculty better, and who will leave our program having made it stronger than when they arrived. We don't want someone who simply fits into our program. We want someone who adds something meaningful to it. We assess fit by getting input from the entire department (faculty, trainees, staff), contacting home programs, and reaching out to letter writers.",
          },
          {
            q: "What are some good questions applicants should ask program directors and faculty during interview day?",
            a: "Candidates should not approach interview day as an interrogation or an opportunity to demonstrate how much they know about the program. They should approach it as a conversation. They should listen carefully to the answers, ask follow up questions, and try to understand the people behind the institution. I also think they should not be afraid to ask questions that go beyond operative numbers, research productivity, and fellowship placement. They should ask about mentorship, culture, integrity, teamwork, and how the program develops its residents as people and physicians. The best question is not necessarily the one that makes a candidate look the smartest. It is the one that helps an applicant determine whether this is the place where he or she can become the neurosurgeon he or she aspires to be. I would also encourage applicants to ask our residents some questions privately that they may hesitate to ask faculty. The resident experience often provides the most relatable perspective on the day-to-day culture, workload, autonomy, and accessibility of leadership.",
          },
          {
            q: "What are your thoughts on thank-you notes and post-interview communication from applicants?",
            a: "Applicants are welcome to send thank-you notes and communicate with us following interviews if they have meaningful questions and would like additional information regarding the program. However, we do not want them to believe that sending thank you notes or follow up emails will change how we rank them. By the time we finish interviewing, we have spent considerable time evaluating an applicant's academic record, clinical performance, research, letters of recommendation, interpersonal skills, communication, and overall potential. Post-interview communication is not going to overcome a weakness in an application, nor should the absence of it negatively affect an otherwise outstanding applicant.",
          },
          {
            q: "What is something you wish more applicants understood about the neurosurgery residency application and interview process?",
            a: "There are many good applicants and many good programs, and the neurosurgical match is very competitive. It is important to understand the culture of a residency training program and identify places an applicant would be a good fit. Applicants need to just be themselves during the interviews. Again, we are not simply looking for a person with the highest scores, the most publications, or the most prestigious medical school affiliation. We are looking for someone with the intellectual ability, character, resilience, humility, and interpersonal skills to succeed in a very demanding specialty. We would also encourage applicants not to lose sight of why they entered medicine and why they chose neurosurgery in the first place. Sometimes, I find that applicants become so consumed with building the perfect application that they forget to demonstrate their genuine passion for the specialty and for taking care of patients. I would want them to understand that residency is a seven-year relationship. We are not just selecting someone to fill a position. We are selecting someone we will teach, mentor, operate with, advocate for, and ultimately send out into the world as a colleague.",
          },
          {
            q: "Is there any other advice you would like to share with medical students preparing to apply to neurosurgery residency?",
            a: "Enjoy the moment. It is a very exciting time for these individuals, and they should cherish the journey to find a program that fits their interests. This can get lost in the competitiveness of everything. The future of neurosurgery is so strong, and they should appreciate the potential opportunity they will have to take care of patients, conduct research, learn from and teach one another, create lasting relationships, and contribute to this wonderful field. The goal should not simply be to match into neurosurgery. The goal should be to become the kind of neurosurgeon whom patients trust, colleagues respect, residents look up to, and future generations of neurosurgeons aspire to emulate. Getting into residency is the beginning of the journey and not the destination.",
          },
        ],
      },
    ],
  },
  {
    slug: "resident",
    label: "From a resident",
    title: "Resident perspective",
    blurb:
      "What residents look for in a strong sub-intern, and how to stand out on an away rotation.",
    sections: [
      {
        heading: "On rotations",
        person: {
          name: "Zachary Uram, MD",
          role: "Junior Resident, Loyola University Medical Center",
          photo: "/advice/uram.jpg",
        },
        qa: [
          {
            q: "What does a strong sub-intern typically do throughout a day on service?",
            a: "I think being a sub-intern is the hardest job you will ever have. The junior residents are learning themselves how to navigate the responsibilities of residency; managing medical students on top of that presents another challenge for them. Your job as a sub-I is to demonstrate your interest and find ways to be helpful without creating more work for the resident, which is easier said than done. Generally, there are a few things that residents would probably find universally helpful: in the morning, updating the handoff with objective measures (drain outputs for post-operative patients, any new imaging obtained over the last 24 hours, important overnight events as noted by nursing, etc.) can be a big help. Rounding on patients whose case you were in is also important, and you should be prepared to present on rounds. Come up with a plan, too! We appreciate you giving it your best effort rather than not thinking about a plan at all.\n\nAt Loyola, we really just expect sub-Is to go to the OR; this is your time to shine and demonstrate to the attendings that you're familiar with the case, the anatomy, common complications, etc. Other programs might have different expectations, so make sure you understand the workflow of each program you rotate at. We also like for you to check in at the end of the day once your case is done; when I was primarily manning the pager, I tried to send sub-Is home once their cases were done, but if there are procedures or anything interesting going on afterward, that's certainly your best opportunity to try an EVD or lumbar drain or whatever else we might have going on.\n\nMost importantly, go home when we tell you to! We're not sending you home because we don't like you; truly, it's that we remember what it's like being a sub-I. You will sometimes work more hours than the intern; maintaining that schedule for 3 months straight is brutal and you can feel burnt out. Take the opportunity to get out of the hospital, study for whatever you need to study for, and explore the city that you're in. As important as getting a feel for the hospital is, you're gonna be spending 7 years at wherever you match. Liking the surrounding area is also hugely important.",
          },
          {
            q: "What time should a sub-intern arrive, and what should they have prepared before morning rounds?",
            a: "This is also variable from program to program, and often year to year. Sub-Is at Loyola usually arrive around 4:45 to start preparing the list. I typically tried to be the first one at the hospital, so knowing everyone else's morning schedule is important. The best advice that I got when I was starting sub-Is was to just \u201calways be around\u201d. That doesn't mean that you have to linger in the work room and spend all day following the resident around, but if we text you that there's a procedure to be done and you're easily reachable and interested in watching/helping, that goes a long way. I personally really like teaching and letting you guys participate, and I bet my co-residents feel the same way.\n\nAs for what to prepare before rounds, the big thing is that you're able to present efficiently and comprehensively on your patients. I'd recommend presenting on patients in the ICU; they're typically the most medically active and will usually have imaging that we can discuss in rounds. Don't forget the little details; as med students it's easy to overlook little details, but those little details can mean the difference between a patient discharging and having to stay in the hospital another day.",
          },
          {
            q: "How should a medical student conduct themselves in the operating room? What should they know or prepare before a case?",
            a: "You should always assume you're going to scrub in. Unless a resident tells you that there isn't going to be much room, or that you'll have a better view of the microscope screen if you're not scrubbed, always plan to scrub. Introduce yourself to the OR nurses/staff and ask if you can get your gloves. Honestly in the beginning they probably won't trust you to drop your own gloves on the back table, so just offer to open them and hand them to the OR nurses. Similar to the advice above, just demonstrate your interest. Ask questions if you have them (but hold off until it's a \u201cgood\u201d time to do so; asking while the attending is manipulating the brain or clipping an aneurysm is probably a bad look). Don't be afraid to ask to do something; I got to do a lot of cool things on my sub-I because I asked.\n\nAs far as case prep goes, you should know what procedure we're doing, generally the steps that are involved, the relevant anatomy, and you should know the patient's history, i.e. why we're doing the surgery on this patient. You'll often get asked about indications for the surgery, especially if there are guidelines that might have swayed us toward operating.",
          },
          {
            q: "How should students present patients on rounds or when presenting a consult?",
            a: "Try to be as brief but as comprehensive as possible. Presenting is an art, one that we're all constantly improving on. If you're not sure if something is relevant or not, feel free to include it; better to have too much info than too little. When I'm presenting a consult, I usually give a one liner about the patient's history, what brought them into the hospital, what neurosurgical issue they have (along with the imaging that they've gotten done), and what I think needs to be done about it.\n\nPresenting on rounds is very similar; give the relevant background, overnight events, updates from the patient, and a plan for the day for that patient. Again, little details matter: does your patient have a foley that needs to come out before discharge? Are they awaiting insurance authorization for rehab? You should know what stands between your patient and discharge.",
          },
          {
            q: "What are some of the most common mistakes you see medical students make during rotations?",
            a: "I think the most common mistake I see is students becoming overly/falsely confident too quickly. If a resident asks you to do something, arguing or giving pushback is obviously frowned upon if their request is within reason. You're here to learn, and that's what we want for you. Demonstrating that you're not a team player is the fastest way to end up on the wrong side of things with the residents.",
          },
          {
            q: "How can students be helpful and proactive without getting in the way?",
            a: "This is why being a sub-I is so difficult. Every resident is going to want different things from you as a sub-I. Some of them will want you to be proactive and reach out to other specialties/ancillary services if you hear us discussing that plan on rounds, while others will want you to take more of an \u201cobserver\u201d role. It's your job to figure out which resident wants what from you. I think the most successful students are the ones who frequently ask if there is anything that they can help with; that gives the resident the opportunity to ask for help in whichever way they need.",
          },
          {
            q: "How should students interact with and build relationships with residents, nurses, advanced practice providers, and other members of the healthcare team?",
            a: "The best bet is to be professional and respectful. I have found that being nice to everyone goes a long way and will make your life easier; nurses, physical therapists, unit clerks, etc. will be happier to help you if they like you. Obviously the residents have spent a lot of time together; the strict professionalism that you start a rotation with will likely give way to a more collegial and friendly relationship before the end of the rotation. Just feel it out; part of residency and medicine (and really any career) is navigating the personalities of your coworkers. If you get good at that, you're gonna enjoy your time at the hospital so much more.",
          },
          {
            q: "How should students prepare for cases the night before? Are there particular resources or topics you recommend reviewing?",
            a: "There are plenty of neurosurgical atlases or online resources that you can use to prepare for cases. I have always found that YouTube videos go a long way because you can find some good operative videos that demonstrate the anatomy and the tools we're likely going to be using.\n\nYou should also review your patient's imaging extensively; you should be able to point out exactly where the pathology is on their scans. Obviously that can be challenging; in my experience you can always ask a resident to walk you through the scans and show you if you're struggling.",
          },
          {
            q: "How should students approach asking questions during rounds, in the OR, or when working with residents?",
            a: "Absolutely ask whatever questions you come up with! Like I mentioned above, if we're actively retracting brain or doing something that requires a lot of attention, hold your question until there's a natural break in the action. Sometimes that means waiting until the end of a case to ask, but try your best to remember the question because that demonstrates to us that you're interested and were paying attention during the surgery.\n\nAs far as asking during rounds or with residents, there's a lot more opportunity. As long as the residents aren't actively running around putting out fires, you should be fine to ask whatever you're curious about.",
          },
          {
            q: "Is there any other advice you would give medical students before starting their neurosurgery rotations?",
            a: "Really, just try to have fun on your sub-Is. You're going to work hard, you're going to spend a lot of time in the hospital, and you're likely going to be tired. But this is an opportunity to immerse yourself in neurosurgery (likely more than you ever have been able to do before in med school), and to hang out with some cool residents. Make sure that you're going to the cases you're interested in. And make sure to be deliberate with your time outside of the hospital. Like I said, you're going to have opportunities to explore a new city; see if it's somewhere you feel like you can spend 7 years. Be a good student, develop good relationships with the residents and the attendings, and make sure you save some time for yourself! Good luck!",
          },
        ],
      },
      {
        heading: "What we notice",
        person: {
          name: "S. Daniel Yang, MD",
          role: "Senior Resident, Loyola University Medical Center",
          photo: "/advice/yang.jpg",
        },
        qa: [
          {
            q: "What makes a rotator stand out in a positive way?",
            a: "While all students are eager to help with any task, the real distinction lies in awareness, knowing the right time and place. Often the best rotators are excellent at reading the room and making themselves available in those moments. These are softer skills, learned through other rotations and the preclinical years, that go a long way, especially in neurosurgery, where patient discussions can be very challenging given how vulnerable our patients are. Being professional and curious also makes rotators stand out. When students prepare in advance for cases and learn the relevant clinical knowledge, it shows and is noticed. It is not so much the amount of knowledge a student has, but the attitude and potential we see.",
          },
          {
            q: "What are some red flags or behaviors that can hurt a student's chances of receiving a strong evaluation?",
            a: "As with the previous question, having a hard time reading the room can reflect poorly on an evaluation. For example, the critical moments of a case are not the ideal time to ask generic questions. Questions are always encouraged, but there are better times to ask them, as our field deals with very acute and critical pathologies.",
          },
          {
            q: "What kind of feedback do residents typically share with the program director about rotators?",
            a: "While this may depend on the program, ours seeks out someone we want to train alongside and have as a future colleague. For that reason, we greatly value input from residents, since we are often the ones working most closely with students. This feedback can include how a student interacts with other staff, as we prioritize kind and humble people who can serve as role models for the next generation.",
          },
          {
            q: "How much influence do residents have on the rank list at your program?",
            a: "This also depends on the program, but at ours, PGY-4 and PGY-5 residents participate in interviews. This lets us take part in selecting applicants who are a good fit for the program. We openly discuss our thoughts on each applicant and take part in rank list meetings as well. We also gather input from other residents who have worked with the students during their rotations to get a more global picture.",
          },
          {
            q: "How do you evaluate a student's work ethic, initiative, and willingness to learn?",
            a: "Some of these characteristics are evident from a student's CV, such as research, standardized test scores, and extracurriculars. We understand it takes a lot of initiative and a strong work ethic to achieve all of this while busy in medical school. Given the recent \u201carms race\u201d in research, applicants are often highly accomplished on paper, and it has become more difficult to discern work ethic through research alone. Letters of recommendation can reveal qualities that a resume cannot. The most definitive way, of course, is the rotation itself, where we can see who you truly are beyond the CV.",
          },
          {
            q: "Does it matter if a student is more quiet or outgoing? What matters more when it comes to making a good impression?",
            a: "I do not think this matters at all. What matters more is recognizing when to be quiet and when to be outgoing. While certain stereotypes exist, neurosurgery encompasses all kinds of personalities, and I do not think there is one universal personality that makes someone more competitive.",
          },
          {
            q: "What do you look for in a student's attitude and behavior when they are tired, stressed, or make a mistake?",
            a: "Neurosurgery is an extremely challenging field, and unfortunately there will be many times when you are tired or stressed as a resident. It is crucial to recognize these difficult moments and to reflect on how to improve in them. This drive for improvement to better patient care is a necessary trait to excel in residency.",
          },
          {
            q: "How much does performance on an away rotation matter compared with the rest of a student's application?",
            a: "I believe letters of recommendation from away rotations are one of the more objective measures of a student's performance. A student may have gotten involved with their home department early in medical school, which is great in its own right, but it can also limit objective evaluation given the relationships formed over the years.",
          },
          {
            q: "What is the best way for students to maintain relationships with residents and faculty after their rotation ends?",
            a: "While easier said than done, I would stay in touch. With your home program, you can stay active through research or grand rounds. These are another way for the department to get to know you and for you to get to know the department. Keep in mind that the match is a two-way system, and you need to rank the programs you think will be the best fit.",
          },
          {
            q: "Have you ever seen a student who wasn't initially particularly impressive become someone the residents really liked by the end of the rotation? What changed?",
            a: "Some students show an immense amount of growth during the rotation and stay memorable once interview season comes around. Not everyone has had the same neurosurgery experience, so the gap can be anything from depth of knowledge to simple rotation etiquette. What matters is how a student responds once their weaker areas are identified, whether through self-reflection or feedback, and how they work to improve on them. I have worked with students who did not appear to be the strongest on day one but were very adaptable and showed immense capability by the last week of their rotation.",
          },
          {
            q: "What is something medical students often misunderstand about how they are evaluated during away rotations?",
            a: "More neurosurgical knowledge does not equal a better evaluation. We are all here to learn, whether students or residents. While preparing for a case and looking up relevant information beforehand shows your eagerness, it is more the attitude toward learning that shines through.",
          },
          {
            q: "Is there any other advice you would give medical students hoping to match into neurosurgery?",
            a: "Really try to spend time learning what the field entails. While it is nearly impossible to truly know what it is like as a student, find mentors and shadow them. Residency is \u201conly\u201d seven years after all, and life as an attending will span decades. Matching is only the first step, and I would strongly encourage an honest reflection on your own career goals, strengths, and weaknesses to see whether this field is the right choice for you.",
          },
        ],
      },
      {
        heading: "Looking back",
        person: {
          name: "John Tsiang, MD",
          role: "Graduated Resident, Loyola University Medical Center",
          photo: "/advice/tsiang.jpg",
        },
        qa: [
          {
            q: "Looking back on medical school, what actually prepared you for residency?",
            a: "Not a lot, actually. My medical school gave me a very solid foundation of knowledge to build upon, which I may be taking for granted when answering this question. Residency is very different from medical school, and also very different from being a sub-intern/acting-intern.",
          },
          {
            q: "What did you worry about as a student that didn't end up mattering?",
            a: "The size of the residency program that I matched to didn't matter as much as I thought. When applying, I prioritized programs with larger cohorts of residents, thinking that cohort size was a proxy measurement for the number of cases performed annually at an institution. I thought a larger cohort also meant the call burden was more spread out. Neither of these ended up being true. I've rotated at programs that have larger cohorts, but residents have to triple scrub to meet their minimum requirements. In order to meet case minimums, programs with larger cohorts also will often send residents out to peripheral site rotations, which mitigates the ability to spread out the call burden. In retrospect, smaller programs may actually get residents into the OR earlier; these programs often employ APP support which lessens the burden on residents. Naturally, all of the above statements are generalizations that are painted with broad strokes. The bottom line here is to not discount a smaller program.",
          },
          {
            q: "What would you tell yourself as an M1?",
            a: "Visit and hang out with the Department of Neurosurgery as much as you can. Attend didactics, conferences, workshops. There's no need to be stiff or uptight with residents or attendings; try to make friends as much as you can.",
          },
          {
            q: "What should students look for when choosing a residency program?",
            a: "This is a very nuanced question, since there are so many variables to consider in a residency program: location, case volume, when residents get to go to the OR, research opportunities, etc. Programs can also misrepresent themselves and inflate clinical numbers. I think being able to answer the question, \u201cAre there personalities like myself, or personalities that I gravitate towards, in this residency program?\u201d helps inform whether a residency would be a good fit, and should perhaps be the number one consideration when applying. Naturally, this question can only be answered through rotating or interviewing at the program in question.",
          },
          {
            q: "What was the hardest part of intern year, and how should newly matched students prepare?",
            a: "The biggest struggle I had during the transition from medical school to residency was the triaging of tasks and getting things done off my list of tasks. This skill and mindset is absolutely necessary to be a good junior resident. However, with the way that medical school curriculums are set up, clinical rotations are more akin to shadowing, and there are very few chances to practice and train this skill. Perhaps some work experience before medical school as a barista or bartender in a busy cafe or bar would have helped.",
          },
          {
            q: "How did you take care of yourself during residency?",
            a: "I didn't take care of myself at all during junior residency. There was a span of about 5 years where I did not exercise. I had a rough time as a junior resident and focused all my energy on clinical work, which didn't leave much capacity to force myself to go exercise post-call(s). At most, taking care of myself meant going out to eat on my day off. Near the end of my fourth year, I noticed how deconditioned I was, and how sluggish I was feeling. As I transitioned into being a senior resident, my schedule, while less predictable, became more free, so I was able to make concerted efforts to be better about my health and exercise more. I feel much better now. My advice would be to try to join a gym or workout class, set a schedule, and keep at it throughout residency.",
          },
          {
            q: "How did you decide on your career path after residency (fellowship, academic medicine, community practice, etc.)?",
            a: "Aneurysms are how I got interested in neurosurgery, and how I initially decided to pursue an endovascular fellowship. There was a lot to like as I learned more about the field. It's a fast-growing field, with new catheters, balloons, stents, coils, and embolization materials being brought to the market each year. Patients generally do well with procedures. And I was technically pretty good in the biplane suite. I'm currently applying to mostly academic jobs; in general, academia treats patients with higher acuity and more complexity, and that's something I would like in a career. I also love teaching.",
          },
          {
            q: "What do you wish someone had told you right after you matched?",
            a: "Don't stress about residency. There's nothing you can do to make it shorter or less intense. Go and travel and don't think about medicine for the next few months.",
          },
        ],
      },
    ],
  },
  {
    slug: "student",
    label: "From a student",
    title: "Student perspective",
    blurb:
      "Advice from medical students pursuing neurosurgery.",
    sections: [
      {
        heading: "Getting started in neurosurgery",
        person: {
          name: "Tiffany San, BS",
          role: "Medical student, Rosalind Franklin University of Medicine & Science",
          photo: "/advice/tiffany.jpg",
        },
        qa: [
          {
            q: "How did you decide that neurosurgery was the right specialty for you? If you were also considering other fields, such as general surgery or neurology, what helped you ultimately choose neurosurgery?",
            a: "I majored in Neuroscience during undergrad, so I came into medical school very interested in the brain. Neurology, neurosurgery, and general surgery were definitely on my list. However, I was nervous about fully committing to neurosurgery because it is extremely competitive, and everyone I had met who wanted to pursue it seemed incredibly smart.\n\nDuring my first year of medical school, I shadowed a lot of physicians in the OR, in clinic, and across different specialties. After a few shadowing experiences, I could quickly cross neurology off my list because I realized I am a surgery person. I really enjoyed the OR environment, and just being there made me excited and happy. So, it eventually came down to general surgery and neurosurgery. Maybe it was because of my undergraduate experience with neuroscience, or maybe it was because all the neurosurgeons I had met were so kind and supportive and seemed to genuinely enjoy what they were doing, but I found myself more drawn to neurosurgery.",
          },
          {
            q: "How did you get exposure to neurosurgery as a medical student without a home program? Were there particular opportunities, such as shadowing, student interest groups, conferences, or mentorship programs, that helped?",
            a: "I reached out to a lot of people! The first person I contacted was my school's specialty advisor. He was also the first neurosurgeon I ever shadowed in the OR, and I really enjoyed the experience.\n\nOne thing I noticed was that I was initially scared to openly say that I was interested in neurosurgery during my first few months of medical school because of the stigma and assumptions that come with pursuing this specialty. However, what I realized was that the more openly you express your interest in this field, the more people you meet and the more people want to help you and connect you with others who can support you. So, that is one piece of advice I would give!\n\nI also joined my school's AANS chapter, where I got to know upperclassmen who wanted to pursue the same specialty and received invaluable advice from them. I attended conferences as well. Usually, before conferences, there are mentorship sessions (e.g. through Women in Neurosurgery (WINS)), so I would participate in those and get paired with mentors. I also participated in the WINS yearlong mentorship program and got involved with WINS's Neurogenesis program. These opportunities were incredibly helpful, especially in building connections and meeting mentors and friends who share the same passion and interests.",
          },
          {
            q: "How did you find your first neurosurgery research project or mentor? How did you approach potential mentors, and what did your first cold email look like?",
            a: "My school doesn't have a home neurosurgery program, so I had to seek out opportunities myself. I started by cold-emailing a lot of people and reaching out to upperclassmen who had successfully navigated this path for advice. I was also lucky to be surrounded by several neurosurgery programs in the Chicagoland area, so I reached out to program directors as well.\n\nThis might be a personal take, but I feel that as long as you are hardworking, passionate, and trustworthy, finding research mentors doesn't have to be very difficult. A lot of people in this field genuinely want to help the next generation.\n\nWhen it comes to developing research projects, there really isn't a shortcut. I feel like you just need to start doing it! Spend a few weeks reviewing the existing literature, try to identify gaps in topics you are interested in, and start developing your own ideas. I know it can be intimidating, and the first time is always scary. So, reach out to people who can help you, whether they are residents, mentors, or upperclassmen, and take ownership of your project. And always remember: rejection is redirection. Don't let journal rejections discourage you. They are very common and are simply part of the process. Your project and paper can only get better through the feedback and comments you receive from reviewers.",
          },
          {
            q: "What types of research projects are realistic for M1s and M2s who are just getting started (e.g., case reports, literature reviews, systematic reviews, database studies)?",
            a: "I think this varies from person to person, but case reports, database studies, and literature reviews are all realistic projects for M1s and M2s. Everything can be learned, so I don't think there is anything that is automatically unrealistic just because you are an M1 or M2.\n\nThe more you do, the more comfortable you will become with research and developing your own projects. My advice would be to just do it and get started without overthinking it!",
          },
          {
            q: "Which organizations, student groups, or programs were most valuable to you (e.g., AANS medical student chapters, Women in Neurosurgery (WINS), or other national organizations)?",
            a: "One of the most helpful opportunities for me has been attending departmental grand rounds. I was lucky enough to join the grand rounds at one of the neurosurgery programs in the area, and it has been incredibly helpful throughout my journey.\n\nI first started attending as an M1, going every week even though I had absolutely no idea what was happening in the room. I felt like the dumbest person there, but that's okay because every single thing they discussed was something new I could learn, and I genuinely enjoyed being there. By my second year, I realized how much I had learned. After completing my neuro block at school, so many things started to make sense. Attending grand rounds also helped me tremendously with my neuro block.\n\nOne attending once told me that you can absorb a lot through osmosis just by listening, and I think that is very very true. At some point, things just started to click. I also developed many research ideas from attending these rounds and eventually started working on projects based on ideas I gained there. This is something I have felt, and still feel, very lucky to have access to as a medical student.",
          },
          {
            q: "How did you balance research, extracurricular activities, medical school coursework, and Step 1 preparation?",
            a: "I am someone who believes that you make time for the things you like. I genuinely enjoy the things I am involved in, whether it is research, departmental grand rounds, or extracurricular activities, so I block out time on my calendar for these activities each week.\n\nOnce you have those blocks in your schedule, you can plan your studying around them. Maybe you study more before or after those activities. I know medical school involves a lot of studying and that there never seems to be enough time, but one piece of advice I received before starting medical school was to track where your time actually goes. You might think you are studying for 12 hours every day, but try to evaluate whether you are actively studying or just spending time looking through lectures and books. By understanding how you are actually using your time and intentionally blocking out your schedule, I think you can find a way to balance the things you want to do as a medical student.\n\nAlso, staying physically active is very helpful. No one can study for 15 hours every day, so it is important to incorporate physical activities, like going to the gym or taking walks, as a way to destress.",
          },
          {
            q: "Looking back, what do you wish you had started doing earlier in medical school?",
            a: "I don't think there is anything I would absolutely change, but one thing I would say is to take all the advice you receive from different people with a grain of salt.\n\nAll the advice you hear comes from people's personal experiences, and what worked for them might not necessarily work for you. For example, someone once told me that medical school is pass/fail, so you don't need to spend too much time studying. That might be true for some people, but I want to become a great physician for my patients, not just become a doctor or a neurosurgeon. So, take all the advice you can get and learn from other people's experiences and mistakes, but ultimately use your own judgment to decide which advice you want to follow.",
          },
          {
            q: "What advice would you give an M1 or M2 who is interested in neurosurgery but has no prior research experience, connections, or home neurosurgery program?",
            a: "Reach out!!! As I mentioned earlier, the more openly you tell people that you are interested in this field, the more people will start connecting you with others they know who are involved in neurosurgery.\n\nThis field seemed so scary and intimidating to me when I first started, especially because I felt like I had a lot of things working against me. I didn't have much clinical research experience, my school didn't have a home program, I didn't know a single neurosurgeon and the mean of 13 publications scared me! It was absolutely hard, but what I realized was that people in this field genuinely want to help and support you, as long as your passion and excitement for neurosurgery are genuine and you continue to show up every day. I am still an M2 and am still figuring things out myself, but I truly live by this quote: \u201cIf you choose to show up every day, the results won't have a choice.\u201d",
          },
          {
            q: "Is there anything else you wish someone had told you when you were first exploring neurosurgery?",
            a: "This is advice I received during one of the WINS virtual events. One of the speakers mentioned, \u201cThere's a place for you in this field if this is truly what you want.\u201d\n\nOf course, you can't slack off, and you need to put in the work, but I believe that there is and will be a place for you if this is truly what you want. Take one step at a time, and stop stressing about the things you cannot control. You will get there eventually.",
          },
        ],
      },
      {
        heading: "Third year (M3)",
        person: {
          name: "Raghav Rajesh, BS",
          role: "Medical student, Wayne State University School of Medicine",
          photo: null,
        },
        intro:
          "A set of questions we are collecting answers for from a current M3. Answers coming soon.",
        qa: [
          { q: "How did you prepare for core rotations while still staying involved in neurosurgery?" },
          { q: "How did you study for Step 2 Clinical Knowledge (CK), and when did you take it?" },
          { q: "How did you keep up research during clinical years?" },
          { q: "How did you get to know neurosurgeons when your school didn't have a home neurosurgery department?" },
          { q: "When and how did you start planning away rotations (aways)?" },
          { q: "How did you think about who would write your letters of recommendation?" },
          { q: "What skills from your core rotations helped you most on neurosurgery? What are the most important things students should know before starting a rotation?" },
          { q: "What was the hardest part of third year, and how did you handle it?" },
        ],
      },
      {
        heading: "Applying and interviews",
        person: {
          name: "Katarina Stephan, BS",
          role: "Medical student, Loyola University Stritch School of Medicine",
          photo: "/advice/katarina.jpg",
        },
        qa: [
          {
            q: "How many away rotations did you complete, and how did you decide which programs to rotate at?",
            a: "The general recommendation that I received was two away rotations in addition to my home sub-I, ideally spread out geographically so that programs in different regions get to know you. Many applicants also mix different types of programs, such as a community program and a larger academic research center, to see different training environments. That said, if you already have a strong sense of what you're looking for, it's perfectly reasonable to target one type of institution. As for what I did, I took a gap year and was heading straight back into clinical rotations with my home neurosurgery sub-I, and rotated at three sub-Is to get as much exposure to the field as possible before applying.",
          },
          {
            q: "How did you navigate the away rotation application process (VSLO, contacting program coordinators, application timelines)?",
            a: "Start early. Many programs open applications on VSLO in early spring, and the most popular summer and early fall slots fill quickly. Program coordinators are incredibly helpful throughout this process, and if you have a question, a quick phone call to their office can sometimes clear things up much faster than via email.",
          },
          {
            q: "Who wrote your letters of recommendation, and how did you approach faculty about requesting them?",
            a: "The narrative letter was a research letter co-written by my PhD advisor and another PI on the project whom I had worked with more closely and who I felt could more accurately represent my contributions to the project. Standardized letters of evaluation came from my sub-Is. Each program had its own process for requesting the letter from the PD or chair, and it was an expected part of the rotation. Typically, the coordinator on your sub-I will help you schedule a meeting with the PD or chair to discuss the letter.",
          },
          {
            q: "How did you build your program list? What factors did you consider when deciding where to apply and which programs to signal?",
            a: "I applied broadly. Every applicant has a different set of priorities; for me geography came first. Staying near my support network was the single most important factor. Second was program culture, specifically whether the training environment is supportive and whether the residents are individuals I hope to train alongside for seven years. Third was whether the program could support my long-term academic goals.",
          },
          {
            q: "What was your ERAS application timeline? Looking back, is there anything you would have done differently or started earlier?",
            a: "If your schedule allows, I'd suggest keeping September free so you can focus on ERAS. My schedule ended up with back-to-back sub-Is from July through October, so I submitted my ERAS application in the middle of a sub-I week. If you end up in a similar position as I did, I strongly recommend having your personal statement drafted and CV updated before your sub-Is begin. ERAS typically opens in early June, so that's a great time to start writing the more narrative portions of the application, such as your most meaningful research experiences. Request your letters early and know that you may have to follow up more than once throughout these months.",
          },
          {
            q: "How did you prepare for residency interviews? What types of questions came up most frequently?",
            a: "The chief residents at Loyola were phenomenal and very accessible in helping me prepare for interviews. I also took advantage of attending CNS in the fall by asking faculty and residents from other programs to run through mock interviews with me while at the conference. Telling your story to people who already know you is one thing, but describing it to a stranger in a constrained 10 to 15 minute window is another challenge.\n\nSome questions you can prepare for: \u201cWhy neurosurgery?\u201d, \u201cTell me about yourself\u201d, \u201cWhy our program?\u201d Others you cannot predict, and for those, you have to rely more on your character as a person and let your genuine passion for neurosurgery drive. These questions are meant to help interviewers get to know you, and while having a script prepared is important for leading the direction of your responses, don't let it take away from your personality.",
          },
          {
            q: "What questions did you ask residents, faculty, and program directors during interviews? Which conversations or answers had the biggest influence on your decision?",
            a: "With faculty, I asked, \u201cWhat qualities lead a resident to be successful in a program like yours?\u201d because the answer tells you what the program truly values. Honestly, what influenced me most wasn't any single answer from faculty or residents. It was what I observed, specifically how residents talked to each other, how attendings spoke to residents, and whether the residents seemed exhausted or genuinely engaged on interview day.\n\nThat said, interview day can be a performance on both sides, and you may not get the full picture of a program's culture in one day. That's where the sub-I, or mentors a few years ahead of you, becomes invaluable, since they may have more insight into what a program is like day-to-day. Let that insight guide you but still form your own impressions. I knew very little about some programs going in, and I left pleasantly surprised.",
          },
          {
            q: "How did you approach building your final rank list? What factors mattered most when deciding how to rank programs?",
            a: "I'm still in the middle of this process, but geography remains my top priority. Residency is a long chapter, and having my support system nearby will matter most on the toughest days. For program fit, I'm looking at whether the residents seem happy and genuinely invested in one another, whether the culture between residents and faculty treats mistakes as opportunities to grow, and whether the program can support my long-term goals, including fellowship opportunities, protected research time, and where its graduates go on to practice.",
          },
          {
            q: "Looking back, is there anything you wish you had known before starting the application and interview process?",
            a: "There is a lot of noise. You'll hear that you need a certain number of publications, that quality matters more than quantity (or the other way around), or that you need a specific Step score or class rank. Many of these things are valid, and they reflect core competencies you'll need to demonstrate when you apply. But don't let them stop you from finding what you are truly passionate about in medical school and pursuing it wholeheartedly. For me, that was working on a first-in-human visual cortical implant trial. That research often didn't fit neatly into the medical student checklist or timeline, but it became one of the most meaningful parts of my medical school experience and shaped the kind of neurosurgeon I hope to become. We are hoping to enter a field where there will always be someone more accomplished in the room, and that drive to keep pushing is perhaps part of what draws us to neurosurgery. Whenever the comparisons creep in, I remind myself of the work that brought me here and why it matters to me.",
          },
          {
            q: "How did you manage the stress and uncertainty of interview season, especially while waiting for Match Day?",
            a: "I leaned on family and friends and made time for hobbies outside of neurosurgery. Trust that the work you've put in will lead you where you're meant to land.",
          },
        ],
      },
    ],
  },
];
