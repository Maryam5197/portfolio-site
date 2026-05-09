import Image from "next/image";

export default function Hero() {
  return (
    <section className="text-center py-20">

      <Image
        src="/maryam.jpg"
        alt="Profile"
        width={180}
        height={180}
        className="rounded-full mx-auto mb-6 border-4 border-cyan-400"
      />

      <h1 className="text-5xl font-bold mb-4">
        Modern Portfolio Website
      </h1>

      <p className="text-gray-400">
        Frontend Developer & UI Designer
      </p>

    </section>
  );
}