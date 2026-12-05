import { RouterLink } from '@angular/router';
import { Component, OnDestroy, OnInit, signal } from '@angular/core';

interface Service {
  title: string;
  text: string;
  icon: string; // SVG path data (24x24, stroke based)
}
 
interface Feature {
  title: string;
  text: string;
}
 
interface Step {
  title: string;
  text: string;
}
 
interface OpeningHour {
  day: string;
  time: string;
}

@Component({
  imports: [RouterLink],
  standalone: true,
  selector: 'app-home-page',
  styleUrl: './home-page.css',
  templateUrl: './home-page.html',
})

export class HomePage {
  // Short trust points shown under the hero (edit to match the practice)
  highlights: string[] = [
    'Gentle, comfortable care',
    'Modern dental equipment',
    'Child friendly',
    'Care for the whole family',
  ];
 
  // Keep these in sync with your Services page
  services: Service[] = [
    {
      title: 'General  Dentistry',
      text: 'Dental exam, cleanings, flouride treatment and fissure sealants ',
      icon: 'M7.5 3C5 3 3.5 5 3.5 7.5c0 2 .7 3.3 1.2 5.2.6 2.3.9 5.3 1.9 7.3.5 1 1.5 1.3 2 .2.7-1.6.9-4.2 1.7-5.3.3-.4.6-.6.9-.6s.6.2.9.6c.8 1.1 1 3.7 1.7 5.3.5 1.1 1.5.8 2-.2 1-2 1.3-5 1.9-7.3.5-1.9 1.2-3.2 1.2-5.2C20.5 5 19 3 16.5 3c-1.7 0-2.8.8-4.5.8S9.2 3 7.5 3z',
    },
    {
      title: 'Restorative Dentistry',
      text: 'Dental fillings, root canal treatment, crowns, bridges and dentures',
      icon: 'M7.5 3C5 3 3.5 5 3.5 7.5c0 2 .7 3.3 1.2 5.2.6 2.3.9 5.3 1.9 7.3.5 1 1.5 1.3 2 .2.7-1.6.9-4.2 1.7-5.3.3-.4.6-.6.9-.6s.6.2.9.6c.8 1.1 1 3.7 1.7 5.3.5 1.1 1.5.8 2-.2 1-2 1.3-5 1.9-7.3.5-1.9 1.2-3.2 1.2-5.2C20.5 5 19 3 16.5 3c-1.7 0-2.8.8-4.5.8S9.2 3 7.5 3z M12 6.5v5 M9.5 9h5',
    },
    {
      title: 'Cosmetic & Aesthetic Dentistry',
      text: 'Teeth whitening, composite bonding, veneers, aesthetic restorations.',
      icon: 'M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z',
    },
    {
      title: 'Extractions',
      text: 'Normal and surgical (chair-side & theatre options available)',
      icon: 'M7.5 3C5 3 3.5 5 3.5 7.5c0 2 .7 3.3 1.2 5.2.6 2.3.9 5.3 1.9 7.3.5 1 1.5 1.3 2 .2.7-1.6.9-4.2 1.7-5.3.3-.4.6-.6.9-.6s.6.2.9.6c.8 1.1 1 3.7 1.7 5.3.5 1.1 1.5.8 2-.2 1-2 1.3-5 1.9-7.3.5-1.9 1.2-3.2 1.2-5.2C20.5 5 19 3 16.5 3c-1.7 0-2.8.8-4.5.8S9.2 3 7.5 3z M10 6.5l4 4 M14 6.5l-4 4',
    },
    {
      title: 'Paediatric Dentistry',
      text: 'Dental exams, cleaning, flouride treatment, fillings, extractions and space maintainers (chair-side & theatre options available)',
     icon: 'M9 12h.01 M15 12h.01 M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5 M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1',
    },
    {
      title: '  Orthodontics',
      text: 'Braces and clear aligners',
     icon: 'M4 7h16a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z M2 12h20 M7 7v10 M12 7v10 M17 7v10',

    },
  ];
 
  features: Feature[] = [
    {
      title: 'Patient-first approach',
      text: 'We listen, explain every step clearly and never rush your visit.',
    },
    {
      title: 'Comfortable, modern practice',
      text: 'A clean, welcoming space equipped with up-to-date technology.',
    },
    {
      title: 'Simple booking',
      text: 'Request an appointment in under a minute and chat to us directly on WhatsApp.',
    },
  ];
 
  steps: Step[] = [
    { title: 'Fill in the form', text: 'Tell us your name, preferred date and the service you need.' },
    { title: 'Tap Request Booking', text: 'We open WhatsApp with your message already written for you.' },
    { title: 'Confirm with us', text: 'Send the message and we will confirm your appointment with you directly.' },
  ];
 
  // TODO: replace with the practice's real operating hours
  hours: OpeningHour[] = [
    { day: 'Monday – Friday', time: '08:00 – 17:00' },
    { day: 'Saturday', time: '08:00 – 13:00' },
    { day: 'Sunday & Public Holidays', time: 'Emergencies Only' },
  ];

  dentist = {
  name: 'Dr. Mokgadi Mabeso',
  image: 'assets/pic1.jpeg', // change the file name if yours is different
  qualifications: [
    'BDS (Wits)',
    'BHSc Molecular Medicine (Honours) (Wits)',
    'BSc Biochemistry and Human Physiology (Wits)',
  ],
  bio: [
    'Dr. Mokgadi Mabeso obtained her Bachelor of Dental Surgery (BDS) from the University of the Witwatersrand (Wits), graduating cum laude.',
    'Her academic journey also includes a Bachelor of Health Sciences Honours in Molecular Medicine and a Bachelor of Science in Biochemistry and Human Physiology, both from Wits.',
    'Her multidisciplinary academic background provides a strong foundation in science, human physiology and clinical dentistry, complementing her commitment to evidence-based dental practice and comprehensive patient care.',
    'With clinical experience across various aspects of general dentistry, Dr. Mabeso has developed skills in restorative dentistry, including fillings, root canal treatment, extractions, crowns, bridges, dentures and aesthetic dental procedures. She is passionate about helping patients achieve and maintain healthy, confident smiles through individualised treatment planning and quality dental care.',
    'Dr. Mabeso believes that a positive dental experience begins with making patients feel comfortable, heard and understood. She takes a gentle, patient-centred approach, with a particular passion for working with children. Her warm and friendly nature allows her to connect with younger patients, helping create positive dental experiences and encouraging healthy oral hygiene habits from an early age.',
    'At Cedar Smiles Dental Clinic, her vision is to create a welcoming, family-friendly environment where patients of all ages feel at ease. She is committed to combining clinical excellence, compassion and attention to detail to make every smile a priority.',
     
  ],
};

photos = [
  { src: 'assets/pic1.jpeg', alt: 'Dr. Mokgadi Mabeso' },
  { src: 'assets/pic2.jpeg', alt: 'Dr. Mokgadi Mabeso' },
  { src: 'assets/pic3.jpeg', alt: 'Dr. Mokgadi Mabeso' },
  { src: 'assets/pic4.jpeg', alt: 'Dr. Mokgadi Mabeso' },
  { src: 'assets/pic5.jpeg', alt: 'Dr. Mokgadi Mabeso' },
  { src: 'assets/pic6.jpeg', alt: 'Dr. Mokgadi Mabeso' },
];

current = signal(0);
private timer?: ReturnType<typeof setInterval>;
private touchStartX = 0;

ngOnInit(): void {
  this.startAutoPlay();
}

ngOnDestroy(): void {
  this.stopAutoPlay();
}

startAutoPlay(): void {
  this.stopAutoPlay();
  this.timer = setInterval(() => this.next(), 4000); // 4000 = 4 seconds
}

stopAutoPlay(): void {
  if (this.timer) {
    clearInterval(this.timer);
    this.timer = undefined;
  }
}

next(): void {
  this.current.update((i) => (i + 1) % this.photos.length);
}

prev(): void {
  this.current.update((i) => (i - 1 + this.photos.length) % this.photos.length);
}

goTo(index: number): void {
  this.current.set(index);
  this.startAutoPlay();
}

onTouchStart(event: TouchEvent): void {
  this.touchStartX = event.changedTouches[0].clientX;
}

onTouchEnd(event: TouchEvent): void {
  const distance = event.changedTouches[0].clientX - this.touchStartX;
  if (Math.abs(distance) > 40) {
    distance < 0 ? this.next() : this.prev();
    this.startAutoPlay();
  }
}

}