import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css';
import './CreateSlot.css';
import { useState } from 'react';
import useApi from '../hooks/useApi';
import axios from 'axios';

type ValuePiece = Date | null;
type Value = ValuePiece | [ValuePiece, ValuePiece];

interface TimeSlot {
    date: Date;
    startTime: string;
    endTime: string;
}

const CreateSlot = () => {
    const [value, onChange] = useState<Value>(new Date());
    const [startTime, setStartTime] = useState<string>('09:00');
    const [endTime, setEndTime] = useState<string>('17:00');
    const [savedSlots, setSavedSlots] = useState<TimeSlot[]>([]);
    const [generatedLink, setGeneratedLink] = useState<string | null>(null);
    const { loading, error, callApi } = useApi();

    const selectedDate = Array.isArray(value) ? value[0] : value;

    const handleSave = async () => {
        if (selectedDate && startTime && endTime) {
            try {
                const formattedDate = new Date(selectedDate.getTime() - (selectedDate.getTimezoneOffset() * 60000)).toISOString().split('T')[0];

                await callApi(() => axios.post('http://localhost:3000/api/availability-slot', {
                    date: formattedDate,
                    startTime,
                    endTime
                }));

                setSavedSlots([...savedSlots, { date: selectedDate, startTime, endTime }]);
            } catch (err) {
                console.error("Error saving slot:", err);
            }
        }
    };

    const handleGenerateLink = () => {
        const uniqueId = Math.random().toString(36).substring(2, 10);
        setGeneratedLink(`${window.location.origin}/book/${uniqueId}`);
    };

    return (
        <div className="slot-container">
            <div className="calendar-section">
                <h2 className="section-title">Select Date</h2>
                <div className="calendar-wrapper">
                    <Calendar onChange={onChange} value={value} />
                </div>
            </div>

            <div className="availability-section">
                <h2 className="section-title">Set Availability</h2>

                {selectedDate ? (
                    <div className="availability-form">
                        <p className="date-display">Selected Date: {selectedDate.toDateString()}</p>

                        <div className="input-group">
                            <label className="time-label">
                                Start Time:
                                <input
                                    type="time"
                                    value={startTime}
                                    onChange={(e) => setStartTime(e.target.value)}
                                    className="time-input"
                                />
                            </label>
                            <label className="time-label">
                                End Time:
                                <input
                                    type="time"
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                    className="time-input"
                                />
                            </label>
                        </div>

                        <button
                            onClick={handleSave}
                            disabled={loading}
                            className="save-button"
                        >
                            {loading ? 'Saving...' : 'Save Slot'}
                        </button>
                        {error && <p className="error-message">{error}</p>}
                    </div>
                ) : (
                    <p className="empty-state">Please select a date from the calendar to set availability.</p>
                )}

                {savedSlots.length > 0 && (
                    <div className="slots-list-container">
                        <h3 className="section-title" style={{ fontSize: '1.25rem' }}>Saved Slots</h3>
                        <ul className="slots-list">
                            {savedSlots.map((slot, index) => (
                                <li key={index} className="slot-item">
                                    <span className="slot-date">{slot.date.toDateString()}</span>
                                    <span className="slot-time">{slot.startTime} - {slot.endTime}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {generatedLink && (
                    <div className="link-display">
                        <p className="link-label">Share this link with clients:</p>
                        <a href={generatedLink} target="_blank" rel="noopener noreferrer" className="generated-link">
                            {generatedLink}
                        </a>
                    </div>
                )}
            </div>
        </div>
    )
}

export default CreateSlot