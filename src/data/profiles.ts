export type Profile = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
};

export const profiles: Profile[] = [
  {
    id: 'sed-ut-perspiciatis',
    title: 'Sed ut perspiciatis',
    description:
      'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem.',
    imageUrl: '/static/png/profile-1.png'
  },
  {
    id: 'lorem-ipsum-dolor',
    title: 'Lorem ipsum dolor',
    description:
      'Amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis.',
    imageUrl: '/static/png/profile-2.png'
  },
  {
    id: 'nemo-enim-ipsam',
    title: 'Nemo enim ipsam',
    description:
      'Consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor.',
    imageUrl: '/static/png/profile-3.png'
  }
];
