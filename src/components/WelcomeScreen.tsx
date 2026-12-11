import { useState, type ReactNode } from "react";
import "./WelcomeScreen.css";

interface WelcomeScreenProps {
    onMedicalHistory: () => void;
    onVisitHistory: () => void;
    onSurgeryDetails: () => void;
    disabled?: boolean;
    children?: ReactNode;
}

function HeroIllustration() {
    return (
        <div className="lv-welcome-hero-art" aria-hidden="true">
            <svg width="112" height="112" viewBox="0 0 112 112" fill="none">
                <circle cx="56" cy="56" r="52" fill="#FFF1F2" />
                <rect x="44" y="18" width="44" height="52" rx="6" fill="#FFFFFF" stroke="#FECDD3" strokeWidth="1.5" />
                <circle cx="55" cy="31" r="5" fill="#BE1230" opacity="0.2" />
                <circle cx="55" cy="30" r="2.5" fill="#BE1230" />
                <path d="M50 37c1.2-2.2 3.2-3.2 5-3.2s3.8 1 5 3.2" stroke="#BE1230" strokeWidth="1.6" strokeLinecap="round" />
                <rect x="64" y="28" width="17" height="3" rx="1.5" fill="#CBD5E1" />
                <rect x="64" y="34" width="13" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="50" y="43" width="31" height="3" rx="1.5" fill="#E2E8F0" />
                <rect x="50" y="49" width="24" height="3" rx="1.5" fill="#E2E8F0" />
                <path d="M40 46h18l4 6h28a4 4 0 0 1 4 4v26a5 5 0 0 1-5 5H41a5 5 0 0 1-5-5V50a4 4 0 0 1 4-4Z" fill="#BE1230" />
                <rect x="61" y="61" width="5" height="16" rx="1.5" fill="#FFFFFF" />
                <rect x="55.5" y="66.5" width="16" height="5" rx="1.5" fill="#FFFFFF" />
                <path d="M24 38v11a11 11 0 0 0 22 0V38" stroke="#9F1239" strokeWidth="3" strokeLinecap="round" />
                <path d="M21 38h5M43 38h5" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
                <path d="M35 60v12a9 9 0 0 0 18 0v-2" stroke="#9F1239" strokeWidth="3" strokeLinecap="round" />
                <circle cx="53" cy="68" r="6" fill="#FFFFFF" stroke="#9F1239" strokeWidth="2.8" />
                <circle cx="53" cy="68" r="2.2" fill="#BE1230" />
            </svg>
        </div>
    );
}

function CardIcon({ type }: { type: "history" | "visit" | "surgery" }) {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
            stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
            strokeLinejoin="round" aria-hidden="true">
            {type === "history" && (
                <>
                    <rect x="5" y="4" width="14" height="17" rx="2" />
                    <path d="M9 4V2.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V4" />
                    <path d="M12 10v6M9 13h6" />
                </>
            )}
            {type === "visit" && (
                <>
                    <rect x="3" y="5" width="18" height="16" rx="2" />
                    <path d="M16 3v4M8 3v4M3 10h18" />
                    <path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" />
                </>
            )}
            {type === "surgery" && (
                <>
                    <path d="m14.5 4.5 5 5-9.5 9.5H5v-5l9.5-9.5Z" />
                    <path d="m12 7 5 5" />
                    <path d="M4 20h16" />
                </>
            )}
        </svg>
    );
}

function QuickPromptCard({
    title,
    description,
    icon,
    onClick,
    disabled,
}: {
    title: string;
    description: string;
    icon: ReactNode;
    onClick: () => void;
    disabled?: boolean;
}) {
    return (
        <button type="button" className="lv-welcome-prompt-card" onClick={onClick} disabled={disabled}>
            <div className="lv-welcome-prompt-icon">{icon}</div>
            <div className="lv-welcome-prompt-title">{title}</div>
            <div className="lv-welcome-prompt-desc">{description}</div>
        </button>
    );
}

export default function WelcomeScreen({
    onMedicalHistory,
    onVisitHistory,
    onSurgeryDetails,
    disabled = false,
    children,
}: WelcomeScreenProps) {
    const [timestamp] = useState(() =>
        new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })
    );
    return (
        <div className="lv-welcome-dashboard">
            <div className="lv-welcome-body">
                <div className="lv-welcome-hero">
                    <div className="lv-welcome-hero-copy">
                        <h2>Hello there! 👋</h2>
                        <p>
                            I can help you quickly get a patient&apos;s{" "}
                            <span className="lv-welcome-accent">Medical History</span>,{" "}
                            <span className="lv-welcome-accent">Visit History</span>, and{" "}
                            <span className="lv-welcome-accent">Surgery Details</span>.
                        </p>
                    </div>
                    <HeroIllustration />
                </div>

                <div className="lv-welcome-section-heading">
                    <span className="lv-welcome-heading-bar" aria-hidden="true" />
                    <span>Try asking me about</span>
                </div>

                <div className="lv-welcome-cards-grid">
                    <QuickPromptCard
                        title="Medical History"
                        description="Diagnoses, conditions, allergies and treatments"
                        icon={<CardIcon type="history" />}
                        onClick={onMedicalHistory}
                        disabled={disabled}
                    />
                    <QuickPromptCard
                        title="Visit History"
                        description="Past and upcoming visits, reasons and notes"
                        icon={<CardIcon type="visit" />}
                        onClick={onVisitHistory}
                        disabled={disabled}
                    />
                    <QuickPromptCard
                        title="Surgery Details"
                        description="Past surgeries, dates, procedure and outcome"
                        icon={<CardIcon type="surgery" />}
                        onClick={onSurgeryDetails}
                        disabled={disabled}
                    />
                </div>

                <div className="lv-welcome-assistant-msg">
                    <div className="lv-welcome-assistant-avatar" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                            <path d="M12 8v5M9.5 10.5h5" />
                        </svg>
                    </div>
                    <div>
                        <div className="lv-welcome-assistant-bubble">
                            Hi! I&apos;m the Luvelo Patient Care Assistant. Would you like to view the
                            patient&apos;s Medical History, Visit History, or Surgery Details?
                        </div>
                        <div className="lv-welcome-assistant-time">
                            {timestamp}
                        </div>
                    </div>
                </div>
            </div>

            <div className="lv-welcome-bottom">
                {children}
            </div>
        </div>
    );
}
