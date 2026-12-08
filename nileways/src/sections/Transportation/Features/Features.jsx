import {
  PlaneTakeoff,
  Route,
  Clock3,
  UsersRound,
  Shield,
} from "lucide-react";

import "./Features.css";

const features = [
  {
    id: 1,
    icon: PlaneTakeoff,
    title: "Airport Transfers",
    description: "Seamless curbside greeting",
  },
  {
    id: 2,
    icon: Route,
    title: "Intercity Journeys",
    description: "Door-to-door transit",
  },
  {
    id: 3,
    icon: Clock3,
    title: "Full-Day Hire",
    description: "Dedicated private chauffeur",
  },
  {
    id: 4,
    icon: UsersRound,
    title: "Group Travel",
    description: "Spacious luxury coaches",
  },
  {
    id: 5,
    icon: Shield,
    title: "Private Transfers",
    description: "Executive VIP protocol",
  },
];

function Features() {
  return (
    <section className="transport-features">
      <div className="transport-features-container">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <article className="transport-feature" key={feature.id}>
              <div className="transport-feature-icon">
                <Icon size={25} strokeWidth={2.2} />
              </div>

              <h3 className="transport-feature-title">
                {feature.title}
              </h3>

              <p className="transport-feature-description">
                {feature.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Features;