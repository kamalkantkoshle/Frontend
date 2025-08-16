import { Component } from '@angular/core';

@Component({
  selector: 'app-about-detail',
  templateUrl: './about-detail.component.html',
  styleUrl: './about-detail.component.scss',
})
// already created in the document
export class AboutDetailComponent {
  directors = [
    {
      name: 'Kamalkant Koshle',
      position: 'Web Developer',
      image: 'images/kamalkant.jpg',
      quote: 'Building Fast, Secure, and Scalable Web Solutions.',
      links: [
        {
          icon: 'linkedin',
          url: 'https://www.linkedin.com/in/kamalkant-koshle-3a3865251',
        },
        { icon: 'twitter', url: '#' },
        { icon: 'email', url: '#' },
      ],
    },
    {
      name: 'Rajiv Malhotra',
      position: 'Program Director',
      image:
        'https://images.unsplash.com/photo-1542190891-2093d38760f2?ixlib=rb-1.2.1&auto=format&fit=crop&w=668&q=80',
      quote: 'Transforming lives through innovative programs',
      links: [
        { icon: 'linkedin', url: '#' },
        { icon: 'twitter', url: '#' },
        { icon: 'email', url: '#' },
      ],
    },
    {
      name: 'Anjali Patel',
      position: 'Head of Finance',
      image:
        'https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-1.2.1&auto=format&fit=crop&w=668&q=80',
      quote: 'Ensuring resources reach those who need them most',
      links: [
        { icon: 'linkedin', url: '#' },
        { icon: 'twitter', url: '#' },
        { icon: 'email', url: '#' },
      ],
    },
  ];
}
