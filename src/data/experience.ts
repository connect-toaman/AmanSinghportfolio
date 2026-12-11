import type { EducationItem, ExperienceItem, LeadershipItem } from '@/types/portfolio';

export const experienceData: ExperienceItem[] = [
  {
    id: 'mtc-group',
    organization: 'MTC Group',
    role: 'Graduate Engineer Trainee — PLC Programmer',
    period: 'Current',
    location: 'On-site',
    description:
      'Joined as a PLC Programmer and currently working on industrial automation and control systems.',
    detailsPending: false,
  },
  {
    id: 'ebluesys',
    organization: 'EBluesys Technologies Pvt. Ltd.',
    role: 'Digital Marketing Executive',
    period: 'August 2026 – October 2026',
    location: 'Kolkata, India',
    description: 'Worked as Digital Marketing Executive.',
  },
  {
    id: 'rcciit',
    organization: 'RCCIIT',
    role: 'Cloud Computing Intern',
    period: 'May 2024 – July 2024',
    location: 'Kolkata, India',
    description: 'Collaborated on technical projects, documentation, and industry-focused solutions.',
  },
];

export const educationData: EducationItem[] = [
  {
    id: 'uit-burdwan',
    institution: 'University Institute of Technology, Burdwan',
    credential: 'B.E. in Information Technology',
    period: '2022–2026',
    score: 'CGPA: 7.00',
  },
  {
    id: 'gd-mission',
    institution: 'GD Mission Public School',
    credential: 'Class 12 — CBSE',
    period: '2020–2021',
    score: '72.40%',
  },
  {
    id: 'st-denis',
    institution: 'St. Denis School',
    credential: 'Class 10 — ICSE',
    period: '2018–2019',
    score: '71.20%',
  },
];

export const leadershipData: LeadershipItem[] = [
  {
    id: 'ppgs-uit',
    organization: 'Public Policy and Governance Society (PPGS), UIT Burdwan',
    role: 'Head of Media & Sponsorship Department',
    confirmed: true,
  },
  {
    id: 'college-fest',
    organization: 'College Fest — UIT Burdwan',
    role: 'Anchor & Head of Media and Distribution Team',
    confirmed: true,
  },
  {
    id: 'college-cricket',
    organization: 'College Cricket Team — UIT Burdwan',
    role: 'Team Captain',
    confirmed: true,
  },
];
