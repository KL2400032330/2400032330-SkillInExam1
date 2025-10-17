import React, { useState } from "react";

const events = [
  { date: "2025-10-05", title: "Meeting", description: "Team meeting at 10 AM" },
  { date: "2025-10-12", title: "Doctor", description: "Doctor appointment at 3 PM" },
  { date: "2025-10-12", title: "Dinner", description: "Dinner with friends" },
  { date: "2025-10-20", title: "Conference", description: "React conference" },
];

function SimpleCalendar() {
  const [selectedDate, setSelectedDate] = useState(null);

  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay();

  const formatDate = (day) =>
    `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

  const selectedEvents = events.filter(e => e.date === selectedDate);

  const weeks = [];
  let dayCounter = 1 - firstDayOfWeek;

  while (dayCounter <= daysInMonth) {
    const days = [];
    for (let i = 0; i < 7; i++, dayCounter++) {
      days.push(dayCounter > 0 && dayCounter <= daysInMonth ? dayCounter : null);
    }
    weeks.push(days);
  }

  return (
    <div>
      <h3>{now.toLocaleString("default", { month: "long" })} {year}</h3>
      <table border="1" cellPadding="5" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
              <th key={day}>{day}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week, wi) => (
            <tr key={wi}>
              {week.map((day, di) => {
                if (!day) return <td key={di}></td>;
                const dateStr = formatDate(day);
                return (
                  <td
                    key={di}
                    onClick={() => setSelectedDate(dateStr)}
                    style={{
                      cursor: "pointer",
                      backgroundColor: selectedDate === dateStr ? "lightblue" : "white",
                      textAlign: "center"
                    }}
                  >
                    {day}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 10 }}>
        {!selectedDate && <p>Click a date to see events</p>}
        {selectedDate && selectedEvents.length === 0 && <p>No events on {selectedDate}</p>}
        {selectedDate && selectedEvents.length > 0 && (
          <div>
            <h4>Events on {selectedDate}:</h4>
            {selectedEvents.map((e, i) => (
              <div key={i}>
                <strong>{e.title}</strong>: {e.description}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SimpleCalendar;
