// photos.js: the ONLY file you edit to add or swap photos.
// 1. Put the photo in the images folder (width 1600px or less, .jpg).
// 2. Add a line inside the chapter you want:  ['my-photo.jpg', 'Short description of the photo'],
// 3. Reorder, move or delete lines freely. Chapters can have as many photos as you like.
window.SITE = {
  bases: ['images/', 'images/images/', ''],
  chapters: [
    { id: "school", year: "2014 - 2020", title: "School events team",
      text: "Organizer, participant and photographer in internal and external school events, including the graduation ceremony. Student Council President from Sep 2018 to Jun 2019.",
      photos: [
        ["school-events-1.jpg", "Student speaking into a microphone during a school assembly"],
        ["school-events-2.jpg", "Receiving a certificate at a school event"],
        ["school-events-3.jpg", "Group selfie with friends and colleagues at a school event"],
        ["school-events-4.jpg", "Students on stage during a school presentation"],
        ["school-events-5.jpg", "Standing with teachers holding certificates in a school courtyard"],
        ["school-events-6.jpg", "Club registration desk at a school event"],
        ["school-events-7.jpg", "Traditional heritage corner at a school event"],
      ] },
    { id: "sport", year: "2015 - 2017", title: "Hoi Jeon Moo Sool",
      text: "I joined the club in the spring of 2015 and continued until the red belt, the last one before the black belt, in mid-2017.",
      photos: [
        ["hoi-jeon-moo-sool-1.jpg", "Club members and instructor in training uniforms"],
        ["hoi-jeon-moo-sool-2.jpg", "Club members posing with martial arts moves"],
        ["hoi-jeon-moo-sool-3.jpg", "Large group of club members and instructors"],
        ["hoi-jeon-moo-sool-certificate.jpg", "Hoi Jeon Moo Sool certificate, June 2017"],
      ] },
    { id: "learn", year: "2017 - 2019", title: "Recognition",
      text: "A praise certificate from the Arab Reading Challenge for excellence and participation (2017-2018), and a certificate of thanks and appreciation from Tamkeen for the Aseel program (2018-2019).",
      photos: [
        ["reading-challenge-1.jpg", "Selfie with fellow participants in an auditorium"],
        ["reading-challenge-certificate.jpg", "Arab Reading Challenge certificate of appreciation"],
        ["aseel-certificate.jpg", "Tamkeen certificate of thanks for the Aseel program"],
        ["aseel-1.jpg", "Group activity with ropes and a ball on the floor"],
        ["aseel-2.jpg", "School group standing in a courtyard"],
        ["aseel-3.jpg", "Two students working on a task together"],
      ] },
    { id: "give", year: "Giving back", title: "Volunteering",
      text: "A volunteer programme sponsored by the school community service center to clean Bahrain beaches. Later came the World Youth Festival in Sochi (2024), the Farmer’s Garden (2024 - 2025) and the Bahrain International Garden Show (2025).",
      photos: [
        ["beach-cleanup.jpg", "Volunteers posing on the beach with rubbish bags after a clean-up"],
      ] },
    { id: "poly", year: "2020 - 2025", title: "Bahrain Polytechnic",
      text: "Bachelor of Engineering Technology (Mechanical). Certified SOLIDWORKS Associate in Mechanical Design (Oct 2023). Internships at Bahrain Steel (2023) and Bapco Refining (2024).",
      photos: [
        ["cswa-certificate.jpg", "SOLIDWORKS Associate certificate in Mechanical Design, October 2023"],
        ["qr-code.jpg", "QR code from the SOLIDWORKS certificate", "nohero"],
      ] },
    { id: "power", year: "Jul 2025 - Oct 2026", title: "Power Engineer, Aggreko",
      text: "Commissioning and operating temporary power for Bapco, DP World Tour and Formula 1, with client and site teams.",
      photos: [
      ] },
    { id: "now", year: "Now", title: "Data Science Bootcamp",
      text: "Studying with General Assembly and adding data skills to an engineering background.",
      photos: [
      ] },
    { id: "next", year: "Next", title: "Associate consulting",
      text: "Bringing structured analysis, data skills and hands-on project execution into advisory and project-based roles.",
      photos: [
      ] },
  ]
};
