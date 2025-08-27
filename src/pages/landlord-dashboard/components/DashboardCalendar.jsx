import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DashboardCalendar = ({ events, onEventClick, onDateSelect }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (date) => {
    const year = date?.getFullYear();
    const month = date?.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay?.getDate();
    const startingDayOfWeek = firstDay?.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days?.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days?.push(new Date(year, month, day));
    }
    
    return days;
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate?.setMonth(currentDate?.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const getEventsForDate = (date) => {
    if (!date) return [];
    return events?.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate?.toDateString() === date?.toDateString();
    });
  };

  const getEventTypeColor = (type) => {
    switch (type) {
      case 'rent': return 'bg-success';
      case 'maintenance': return 'bg-warning';
      case 'lease': return 'bg-primary';
      case 'inspection': return 'bg-secondary';
      default: return 'bg-muted';
    }
  };

  const isToday = (date) => {
    if (!date) return false;
    const today = new Date();
    return date?.toDateString() === today?.toDateString();
  };

  const isSelected = (date) => {
    if (!date) return false;
    return date?.toDateString() === selectedDate?.toDateString();
  };

  const handleDateClick = (date) => {
    if (!date) return;
    setSelectedDate(date);
    onDateSelect && onDateSelect(date);
  };

  const days = getDaysInMonth(currentDate);

  return (
    <div className="bg-card border border-border rounded-lg shadow-card">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">
            {monthNames?.[currentDate?.getMonth()]} {currentDate?.getFullYear()}
          </h3>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigateMonth(-1)}
              className="w-8 h-8"
            >
              <Icon name="ChevronLeft" size={16} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigateMonth(1)}
              className="w-8 h-8"
            >
              <Icon name="ChevronRight" size={16} />
            </Button>
          </div>
        </div>
      </div>
      <div className="p-4">
        {/* Days of week header */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {daysOfWeek?.map((day) => (
            <div key={day} className="text-center text-sm font-medium text-muted-foreground py-2">
              {day}
            </div>
          ))}
        </div>
        
        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">
          {days?.map((date, index) => {
            const dayEvents = getEventsForDate(date);
            return (
              <div
                key={index}
                className={`min-h-[40px] p-1 rounded-md cursor-pointer transition-smooth ${
                  date ? 'hover:bg-muted/50' : ''
                } ${
                  isSelected(date) ? 'bg-primary/10 border border-primary/20' : ''
                } ${
                  isToday(date) ? 'bg-accent/10' : ''
                }`}
                onClick={() => handleDateClick(date)}
              >
                {date && (
                  <>
                    <div className={`text-sm font-medium ${
                      isToday(date) ? 'text-accent font-semibold' : 'text-foreground'
                    }`}>
                      {date?.getDate()}
                    </div>
                    <div className="space-y-1 mt-1">
                      {dayEvents?.slice(0, 2)?.map((event, eventIndex) => (
                        <div
                          key={eventIndex}
                          className={`w-full h-1 rounded-full ${getEventTypeColor(event?.type)}`}
                          title={event?.title}
                        />
                      ))}
                      {dayEvents?.length > 2 && (
                        <div className="text-xs text-muted-foreground">
                          +{dayEvents?.length - 2}
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
        
        {/* Legend */}
        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex flex-wrap gap-4 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-success rounded-full"></div>
              <span className="text-muted-foreground">Rent Due</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-warning rounded-full"></div>
              <span className="text-muted-foreground">Maintenance</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-primary rounded-full"></div>
              <span className="text-muted-foreground">Lease Events</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCalendar;