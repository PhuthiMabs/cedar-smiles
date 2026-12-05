import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Service {
  title: string;
  text: string;
  icon: string; // SVG path data (24x24, stroke based)
}

interface Assurance {
  title: string;
  text: string;
}

@Component({
  imports: [RouterLink],
  standalone: true,
  selector: 'app-services-page',
  styleUrl: './services-page.css',
  templateUrl: './services-page.html',
})
export class ServicesPage {
  // TODO: edit to match the treatments Cedar Smiles actually offers.
  // Titles must match the service list in the Request Booking page.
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

  assurances: Assurance[] = [
    {
      title: 'Comfort first',
      text: 'Every treatment is explained clearly and tailored to keep you comfortable.',
    },
    {
      title: 'Personalised care',
      text: 'Your treatment plan is built around your needs, not a one-size-fits-all approach.',
    },
    {
      title: 'Not sure what you need?',
      text: 'Choose “Other / Not sure” when booking and we will guide you from there.',
    },
  ];
}
