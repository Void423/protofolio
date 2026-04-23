import Link from "next/link";

export default function Navbar() {
  const dataNav = [
    {
      title: "Summary",
      link: "#summary",
    },
    {
      title: "Education",
      link: "#education",
    },
    {
      title: "Experience",
      link: "#experience",
    },
    {
      title: "Skills",
      link: "#skills",
    },
    {
      title: "Certificates",
      link: "#certificates",
    },
  ];
  return (
    <nav>
      <h1>PORTOFOLIO</h1>
      <ul>
        {dataNav.map((item, index) => (
          <li key={index}>
            <Link href={item.link}>{item.title}</Link>
          </li>
        ))}
      </ul>
      <button>HIRE ME</button>
    </nav>
  );
}
