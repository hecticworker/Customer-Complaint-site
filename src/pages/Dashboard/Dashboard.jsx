import QueueCard from "./components/QueueCard";
import Button from "../../components/Button.jsx";
import { useNavigate } from "react-router-dom";
import call from "../../assets/phone.svg";
import sms from "../../assets/message.svg";
import wht from "../../assets/whatsapp.svg";
import clip from "../../assets/clipboard.svg";

function Dashboard() {
  const navigate = useNavigate();
  const   steps = ["Customer Info", "Entity", "Narrative"];
  const handleComplaint = () => {
    navigate("/submit-complaint");
  };

  const cards = [
    {
      imageSrc: call,
      title: "Call",
      description: "Immediate support from our experts.",
      buttonText: "Connect Now",
      variant: "blue",
    },
    {
      imageSrc: sms,
      title: "SMS",
      description: "Get in touch with us via text message.",
      buttonText: "Send Message",
      variant: "blue",
    },
    {
      imageSrc: wht,
      title: "WhatsApp",
      description: "Chat with us on WhatsApp for instant support.",
      buttonText: "Chat Now",
      variant: "green",
    },
    {
      imageSrc: clip,
      title: "Submit Complaint",
      description: "Manage your tasks and reminders.",
      buttonText: "View Details",
      variant: "red",
      action: handleComplaint,
    },
  ];

  return (
    <div className="flex flex-col items-center gap-6">

      {/* Welcome */}
      <div className="w-full rounded-lg border border-[#292935] bg-[#0f102195] p-10 text-center hover:scale-[1.02] hover:shadow-[0_0_9px_5px_rgba(34,211,238,.12)]">

        <h1 className="text-3xl font-medium text-cyan-400">
          WELCOME
        </h1>

        <p className="mt-4 text-[#cbcbcb]">
          Your institution's digital hub for seamless communication and
          support.
        </p>

        <div className="mt-6 flex justify-center gap-5">
          <button className="rounded-lg border border-cyan-400 bg-cyan-400 px-10 py-2.5 font-bold text-black">
            View History
          </button>

          <button className="rounded-lg border border-cyan-400 bg-[#161623] px-10 py-2.5 font-bold text-cyan-400 hover:bg-cyan-400/10">
            Quick Guide
          </button>
        </div>

      </div>

      {/* Cards */}
      <div className="grid w-full grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <QueueCard
            key={card.title}
            {...card}
            onSelect={card.action || (() => console.log(card.title))}
          />
        ))}
      </div>

    </div>
  );
}

export default Dashboard;