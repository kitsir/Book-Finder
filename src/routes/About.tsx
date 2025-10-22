// src/routes/About.tsx
export default function About() {
  const teamMembers = [
    {
      name: "ปริญญา นาคสีเขียว",
      studentId: "1650702051",
      role: "Frontend Developer",
      avatar: "./img/Tle.jpg",
    },
    {
      name: "กิจ วิเศษคามิน",
      studentId: "1650705468",
      role: "Backend Developer",
      avatar: "./img/Kit.jpg",
    },
    {
      name: "ถิรวุฒิ ไชยพินิจ",
      studentId: "1650707308",
      role: "UI/UX Designer",
      avatar: "./img/Top.jpg",
    },
  ];

  return (
    <div className="container mx-auto p-6 max-w-6xl">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 text-gray-900">
          About BookFinder
        </h1>
        <p className="text-xl text-gray-600">
          ระบบค้นหาและจัดการหนังสือออนไลน์
        </p>
      </div>

      {/* Team Section */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-3 text-gray-900">
          ทีมผู้พัฒนา
        </h2>
        <p className="text-gray-600">Development Team</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-12">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 overflow-hidden"
          >
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 flex justify-center">
              <div className="w-32 h-32 rounded-full bg-white p-2 shadow-md">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full rounded-full"
                />
              </div>
            </div>
            <div className="p-6 text-center">
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                {member.name}
              </h3>
              <div className="inline-block px-4 py-1 bg-gray-100 rounded-full text-sm font-mono text-gray-700 mb-3">
                {member.studentId}
              </div>
              <p className="text-gray-600 font-medium">{member.role}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Note */}
      <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center">
        <p className="text-gray-700">
          ข้อมูลหนังสือทั้งหมดมาจาก{" "}
          <a
            href="https://developers.google.com/books"
            target="_blank"
            rel="noreferrer"
            className="font-bold text-gray-900 hover:underline"
          >
            Google Books API
          </a>{" "}
          ซึ่งเป็นโครงการเปิดที่รวบรวมข้อมูลหนังสือจากทั่วโลก
        </p>
      </div>
    </div>
  );
}