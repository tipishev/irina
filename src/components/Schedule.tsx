import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const translations = {
  ru: {
    title: "Расписание и возрастные группы",
    notice: "Весна 2027. Предварительное расписание (возможны изменения).",
    groups: {
      children: {
        title: "🎨 Группы 7–10 лет",
        schedule: ["Вторник – 17:00", "Среда – 17:00", "Пятница – 17:00"],
        duration: "Продолжительность занятий: 1,5 часа",
        price: "Абонемент (10 занятий): 2400 крон"
      },
      teens: {
        title: "🧑‍🎨 Группа 12–16 лет",
        schedule: ["Четверг – 16:00", "Пятница – 15:30"],
        duration: "Продолжительность занятий: 1,5 часа",
        price: "Абонемент (10 занятий): 2400 крон"
      },
      academicDrawing: {
        title: "✏️ Группа Академический рисунок (подростки)",
        schedule: ["Вторник – 16:00", "Среда – 16:00"],
        duration: "Продолжительность занятий: 1,5 часа",
        price: "Абонемент (10 занятий): 2400 крон"
      }
    },
    additional: {
      title: "Дополнительные возможности",
      dropIn: "🔹 Разовое занятие (по записи, при наличии мест): 250 крон",
      trial: "🔹 Пробный урок (1 час): 150 крон"
    }
  },
  en: {
    title: "Schedule and Age Groups",
    notice: "Spring 2027. Preliminary schedule (subject to change).",
    groups: {
      children: {
        title: "🎨 Groups 7–10 years",
        schedule: ["Tuesday – 17:00", "Wednesday – 17:00", "Friday – 17:00"],
        duration: "Lesson duration: 1.5 hours",
        price: "Subscription (10 lessons): 2400 kr"
      },
      teens: {
        title: "🧑‍🎨 Group 12–16 years",
        schedule: ["Thursday – 16:00", "Friday – 15:30"],
        duration: "Lesson duration: 1.5 hours",
        price: "Subscription (10 lessons): 2400 kr"
      },
      academicDrawing: {
        title: "✏️ Academic Drawing group (teenagers)",
        schedule: ["Tuesday – 16:00", "Wednesday – 16:00"],
        duration: "Lesson duration: 1.5 hours",
        price: "Subscription (10 lessons): 2400 kr"
      }
    },
    additional: {
      title: "Additional Options",
      dropIn: "🔹 Single lesson (by appointment, subject to availability): 250 kr",
      trial: "🔹 Trial lesson (1 hour): 150 kr"
    }
  },
  sv: {
    title: "Schema och åldersgrupper",
    notice: "Våren 2027. Preliminärt schema (ändringar kan förekomma).",
    groups: {
      children: {
        title: "🎨 Grupper 7–10 år",
        schedule: ["Tisdag – 17:00", "Onsdag – 17:00", "Fredag – 17:00"],
        duration: "Lektionslängd: 1,5 timmar",
        price: "Prenumeration (10 lektioner): 2400 kr"
      },
      teens: {
        title: "🧑‍🎨 Grupp 12–16 år",
        schedule: ["Torsdag – 16:00", "Fredag – 15:30"],
        duration: "Lektionslängd: 1,5 timmar",
        price: "Prenumeration (10 lektioner): 2400 kr"
      },
      academicDrawing: {
        title: "✏️ Akademisk teckning (tonåringar)",
        schedule: ["Tisdag – 16:00", "Onsdag – 16:00"],
        duration: "Lektionslängd: 1,5 timmar",
        price: "Prenumeration (10 lektioner): 2400 kr"
      }
    },
    additional: {
      title: "Ytterligare alternativ",
      dropIn: "🔹 Enstaka lektion (efter bokning, i mån av plats): 250 kr",
      trial: "🔹 Provlektion (1 timme): 150 kr"
    }
  }
};

type Language = 'ru' | 'en' | 'sv';

interface ScheduleProps {
  currentLang: Language;
}

export const Schedule = ({ currentLang }: ScheduleProps) => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-secondary">
          {translations[currentLang].title}
        </h2>
        <p className="text-center mb-12 text-secondary/80">{translations[currentLang].notice}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.values(translations[currentLang].groups).map((group, index) => (
            <Card key={index} className="fade-in">
              <CardHeader>
                <CardTitle className="text-xl text-primary">{group.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    {group.schedule.map((time, idx) => (
                      <p key={idx} className="text-secondary">{time}</p>
                    ))}
                  </div>
                  <p className="text-secondary/80">{group.duration}</p>
                  <p className="text-secondary font-medium">{group.price}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <Card className="mt-8 fade-in">
          <CardHeader>
            <CardTitle className="text-xl text-primary">
              {translations[currentLang].additional.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <p className="text-secondary">{translations[currentLang].additional.dropIn}</p>
              <p className="text-secondary">{translations[currentLang].additional.trial}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};