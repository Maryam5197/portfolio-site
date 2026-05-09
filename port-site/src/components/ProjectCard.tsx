import Image from "next/image";

type Props = {
  title: string;
  desc: string;
  image: string;
};

export default function ProjectCard({
  title,
  desc,
  image,
}: Props) {
  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden border border-gray-800 hover:border-cyan-400 transition">

      <Image
        src={image}
        alt={title}
        width={500}
        height={300}
        className="w-full h-52 object-cover"
      />

      <div className="p-6">

        <h3 className="text-2xl font-semibold mb-3">
          {title}
        </h3>

        <p className="text-gray-400">
          {desc}
        </p>

      </div>
    </div>
  );
}