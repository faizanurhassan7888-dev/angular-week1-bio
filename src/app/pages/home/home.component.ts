import { Component } from '@angular/core';

interface ProjectItem {
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  name: string = 'Faizanur Hassan';
  title: string = 'Digital Professional';
  studentId: string = 'CC205484';
  bio: string = 'I am a beginner web development student who is learning how to build simple and clean websites using Angular.';
  profileImage: string = 'assets/profile.svg';

  projects: ProjectItem[] = [
    {
      title: 'Student Bio App',
      description: 'A simple Angular project that shows my profile details and basic components.'
    },
    {
      title: 'Skills Display',
      description: 'A page that lists my technical skills in an easy and clear format.'
    }
  ];
}
