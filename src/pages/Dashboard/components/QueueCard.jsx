import { useState } from "react";

function QueueCard({imageSrc, title, description, buttonText, variant, onSelect,
}) {
    const [isHovered, setIsHovered] = useState(false);

    const variants = {
        blue: {
            titleColor: "#22D3EE",
            backgroundColor: "#06B6D4",
            buttonColor: "#3b424a8f",
            buttonTextColor: "#fff",
            buttonHoverColor: "#22D3EE",
            buttonHoverTextColor: "#1d2022",
            imageColor: "#fff",
        },

        green: {
            titleColor: "#2ef63b",
            backgroundColor: "#0bc717",
            buttonColor: "#3b424a8f",
            buttonTextColor: "#fff",
            buttonHoverColor: "#14ce03ec",
            buttonHoverTextColor: "#1d2022",
            imageColor: "#fff",
        },

        red: {
            titleColor: "#fb3c3c",
            backgroundColor: "#fb3c3c",
            buttonColor: "#3b424a8f",
            buttonTextColor: "#fff",
            buttonHoverColor: "#ff3d3d",
            buttonHoverTextColor: "#fff",
            imageColor: "#fff",
        },
    };

    const colors = variants[variant];
    return (
        <div
            className="flex flex-col items-center justify-center rounded-xl border border-[#292935e8] bg-[#0f102195] px-10 py-6 hover:scale-[1.03] hover:shadow-[0_0_9px_5px_rgba(34,211,238,0.115)]
      "
        >
            {/* Icon */}

            <div
                className="mb-3 flex h-[60px] w-[60px] items-center justify-center rounded-[25%] "
                style={{ backgroundColor: colors.backgroundColor }}
            >
                <img
                    src={imageSrc}
                    alt={title}
                    className="w-10 invert"
                    style={{ color: colors.imageColor }}
                />
            </div>

            {/* Title */}

            <p
                className="pb-1 text-lg font-bold"
                style={{ color: colors.titleColor }}
            >
                {title}
            </p>

            {/* Description */}

            <p className="mb-5 text-sm text-[#cbcbcb]">
                {description}
            </p>

            {/* Button */}

            <button
                onClick={onSelect}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                style={{
                    backgroundColor: isHovered ? colors.buttonHoverColor : colors.buttonColor,
                    color: isHovered ? colors.buttonHoverTextColor : colors.buttonTextColor,
                }}
                className="rounded-md px-10 py-2.5 font-bold hover:scale-105 hover:cursor-pointer"
            >
                {buttonText}
            </button>
        </div>
    );
}

export default QueueCard;