export interface Candidate {
  id: string;
  name: string;
  position: string;
  photo: string;
  manifesto: string;
  department: string;
  level: string;
}

export interface Position {
  id: string;
  title: string;
  description: string;
}

export const positions: Position[] = [
  { id: 'president', title: 'President', description: 'Chief executive of the Student Union Government' },
  { id: 'vice-president', title: 'Vice President', description: 'Deputy to the President' },
  { id: 'secretary', title: 'General Secretary', description: 'Chief administrative officer' },
  { id: 'treasurer', title: 'Treasurer', description: 'Financial controller of the union' },
  { id: 'pro', title: 'Public Relations Officer', description: 'Official spokesperson of the union' },
  { id: 'welfare', title: 'Welfare Director', description: 'Student welfare and affairs' },
];

export const candidates: Candidate[] = [
  // President
  {
    id: 'p1',
    name: 'Adebayo Johnson',
    position: 'president',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    manifesto: 'A united campus is a progressive campus. I promise to bridge the gap between students and administration, improve hostel facilities, and ensure transparent governance.',
    department: 'Political Science',
    level: '400 Level',
  },
  {
    id: 'p2',
    name: 'Chidinma Okonkwo',
    position: 'president',
    photo: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=400&fit=crop&crop=face',
    manifesto: 'Education first, welfare always. My administration will prioritize scholarship opportunities, mental health support, and academic excellence programs.',
    department: 'Law',
    level: '500 Level',
  },
  // Vice President
  {
    id: 'vp1',
    name: 'Emmanuel Nwachukwu',
    position: 'vice-president',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=face',
    manifesto: 'Supporting leadership with dedication. I will work closely with the President to ensure all promises are fulfilled and students voices are heard.',
    department: 'Engineering',
    level: '400 Level',
  },
  {
    id: 'vp2',
    name: 'Blessing Adeleke',
    position: 'vice-president',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face',
    manifesto: 'Together we rise. My focus is on creating more student employment opportunities and improving campus security for all.',
    department: 'Medicine',
    level: '400 Level',
  },
  // General Secretary
  {
    id: 's1',
    name: 'Oluwaseun Akinola',
    position: 'secretary',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    manifesto: 'Efficiency in administration. I will digitize all SUG records, ensure timely communication, and maintain transparency in all operations.',
    department: 'Computer Science',
    level: '300 Level',
  },
  {
    id: 's2',
    name: 'Fatima Ibrahim',
    position: 'secretary',
    photo: 'https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop&crop=face',
    manifesto: 'Organization is key. I promise to streamline SUG processes, create a student feedback system, and ensure accountability.',
    department: 'Mass Communication',
    level: '300 Level',
  },
  // Treasurer
  {
    id: 't1',
    name: 'Michael Obi',
    position: 'treasurer',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face',
    manifesto: 'Every naira counts. I will ensure transparent financial reporting, maximize fund utilization, and introduce student entrepreneurship grants.',
    department: 'Accounting',
    level: '400 Level',
  },
  {
    id: 't2',
    name: 'Grace Eze',
    position: 'treasurer',
    photo: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
    manifesto: 'Financial integrity matters. I will publish quarterly financial reports and create emergency funds for students in need.',
    department: 'Economics',
    level: '300 Level',
  },
  // PRO
  {
    id: 'pro1',
    name: 'David Okoro',
    position: 'pro',
    photo: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&h=400&fit=crop&crop=face',
    manifesto: 'Amplifying student voices. I will revamp our social media presence, create a student newsletter, and ensure timely information dissemination.',
    department: 'Mass Communication',
    level: '300 Level',
  },
  {
    id: 'pro2',
    name: 'Amara Udoh',
    position: 'pro',
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face',
    manifesto: 'Communication is power. I will create a mobile app for SUG updates, organize press conferences, and build media partnerships.',
    department: 'Journalism',
    level: '400 Level',
  },
  // Welfare Director
  {
    id: 'w1',
    name: 'Samuel Adeyemi',
    position: 'welfare',
    photo: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400&h=400&fit=crop&crop=face',
    manifesto: 'Students first, always. I will establish a student health center, create counseling services, and improve cafeteria quality.',
    department: 'Psychology',
    level: '400 Level',
  },
  {
    id: 'w2',
    name: 'Ngozi Uchenna',
    position: 'welfare',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face',
    manifesto: 'Your welfare is my priority. I promise to fight for better hostel conditions, affordable meals, and student emergency support.',
    department: 'Social Work',
    level: '300 Level',
  },
];

export const getPositionTitle = (positionId: string): string => {
  return positions.find(p => p.id === positionId)?.title || positionId;
};

export const getCandidatesByPosition = (positionId: string): Candidate[] => {
  return candidates.filter(c => c.position === positionId);
};

// Election end date - set to 7 days from now for demo
export const electionEndDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
