import connectDB from '@/lib/db';

export default async function Home() {
  await connectDB();
  return <div>Hello world</div>;
}
