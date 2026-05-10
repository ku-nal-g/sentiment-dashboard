import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class BotService {

  botResponse: any = [
    {
      "Bot": "Hello, thank you for calling forHealth AUS. My name is nova. How can I assist you today?",
      "sentiment": 1,
      "booking": null,
      "topics_covered": "greeting",
      "contextual_accuracy": "95%",
      "bot_response_time": "1.5 sec",
      "speech_rate": 210
    },
    {
      "Patient": "Hi, I need to cancel my appointment.",
      "sentiment": 0,
      "booking": {
        "status": "cancelled",
        "date": "01-02-2024",
        "time": "02:00pm",
        "doctor_name": "Dr. Patel",
        "profile_pic": "assets/user-profile.png",
      },
      "topics_covered": null,
      "contextual_accuracy": "90%",
      "bot_response_time": "1.2 sec",
      "speech_rate": 205
    },
    {
      "Bot": "Absolutely, I can help you with that. May I have your name and mobile phone number for verification, please?",
      "sentiment": 1,
      "booking": null,
      "topics_covered": "verification",
      "contextual_accuracy": "98%",
      "bot_response_time": "1.8 sec",
      "speech_rate": 215
    },
    {
      "Patient": "My name is abhishek agarwal, and my phone number is 9822765322.",
      "sentiment": 0,
      "booking": null,
      "topics_covered": "personal_info",
      "contextual_accuracy": "93%",
      "bot_response_time": "1.4 sec",
      "speech_rate": 212
    },
    {
      "Bot": "Thank you, abhishek. For security purposes, I'll need to send you a one-time verification code to your mobile phone. Could you please confirm the code once you receive it?",
      "sentiment": 1,
      "booking": null,
      "topics_covered": "verification",
      "contextual_accuracy": "96%",
      "bot_response_time": "1.6 sec",
      "speech_rate": 207
    },
    {
      "Patient": "I received the notification, and it is 582366.",
      "sentiment": 0,
      "booking": null,
      "topics_covered": "verification",
      "contextual_accuracy": "92%",
      "bot_response_time": "1.3 sec",
      "speech_rate": 217
    },
    {
      "Bot": "Thank you, abhishek. I've verified your identity. Now, let me check your appointments. You currently have two appointments scheduled. One with Dr. Patel tomorrow morning at 10:00 AM and another with Dr. alex next week on Monday at 2:00 PM. Is there a specific appointment you'd like to cancel?",
      "sentiment": 1,
      "booking": null,
      "topics_covered": "appointment_management",
      "contextual_accuracy": "97%",
      "bot_response_time": "1.7 sec",
      "speech_rate": 219
    },
    {
      "Patient": "Yes, I need to cancel my appointment with Dr. Patel for tomorrow morning.",
      "sentiment": 0,
      "booking": {
        "status": "cancelled",
        "date": "05-02-2024",
        "time": "10:00pm",
        "doctor_name": "Dr. Patel",
        "profile_pic": "assets/user-profile.png",
      },
      "topics_covered": "appointment_cancellation",
      "contextual_accuracy": "91%",
      "bot_response_time": "1.1 sec",
      "speech_rate": 210
    },
    {
      "Bot": "Alright, I'll proceed with canceling your appointment with Dr. Patel for tomorrow morning at 10:00 AM. Are you sure you want to cancel this appointment?",
      "sentiment": 1,
      "booking": null,
      "topics_covered": "appointment_cancellation",
      "contextual_accuracy": "94%",
      "bot_response_time": "1.9 sec",
      "speech_rate": 216
    },
    {
      "Patient": "Yes, please cancel it.",
      "sentiment": 0,
      "booking": null,
      "topics_covered": "confirmation",
      "contextual_accuracy": "89%",
      "bot_response_time": "1.3 sec",
      "speech_rate": 220
    },
    {
      "Bot": "Your appointment with Dr. Patel for tomorrow morning at 10:00 AM has been successfully canceled. Is there anything else I can assist you with?",
      "sentiment": 1,
      "booking": null,
      "topics_covered": "appointment_management",
      "contextual_accuracy": "95%",
      "bot_response_time": "1.5 sec",
      "speech_rate": 208
    },
    {
      "Patient": "Yes, I'd like to schedule a new appointment with Dr. alex for next Thursday afternoon, preferably around 3:00 PM.",
      "sentiment": 1,
      "booking": {
        "status": "scheduled",
        "date": "01-01-2024",
        "time": "01:00am",
        "profile_pic": "assets/dummy-profile.png",
        "doctor_name": "Dr. alex"
      },
      "topics_covered": "appointment_scheduling",
      "contextual_accuracy": "98%",
      "bot_response_time": "1.6 sec",
      "speech_rate": 204
    },
    {
      "Bot": "Let me check Dr. alex's availability for you. I have an opening next Thursday at 3:15 PM. Would that work for you?",
      "sentiment": 1,
      "booking": null,
      "topics_covered": "availability_check",
      "contextual_accuracy": "96%",
      "bot_response_time": "1.7 sec",
      "speech_rate": 213
    },
    {
      "Patient": "Yes, that's fine.",
      "sentiment": 1,
      "booking": null,
      "topics_covered": "confirmation",
      "contextual_accuracy": "90%",
      "bot_response_time": "1.2 sec",
      "speech_rate": 218
    },
    {
      "Bot": "Great, I've successfully scheduled your appointment with Dr. alex for next Thursday at 3:15 PM. Is there anything else I can assist you with today, Abhishek Aggarwal?",
      "sentiment": 1,
      "booking": {
        "status": "scheduled",
        "date": "05-01-2024",
        "time": "03:00am",
        "profile_pic": "assets/dummy-profile.png",
        "doctor_name": "Dr. alex"
      },
      "topics_covered": "appointment_management",
      "contextual_accuracy": "97%",
      "bot_response_time": "1.8 sec",
      "speech_rate": 214
    },
    {
      "Patient": "No, that's all, thank you.",
      "sentiment": 1,
      "booking": null,
      "topics_covered": "gratitude",
      "contextual_accuracy": "92%",
      "bot_response_time": "1.3 sec",
      "speech_rate": 206
    },
    {
      "Bot": "You're welcome, abhishek. If you have any further questions or need assistance in the future, feel free to give us a call. Have a wonderful day!",
      "sentiment": 1,
      "booking": null,
      "topics_covered": "farewell",
      "contextual_accuracy": "99%",
      "bot_response_time": "1.4 sec",
      "speech_rate": 211
    },
    {
      "Patient": "You too, bye.",
      "sentiment": 1,
      "booking": null,
      "topics_covered": "farewell",
      "contextual_accuracy": "93%",
      "bot_response_time": "1.1 sec",
      "speech_rate": 209
    },
    {
      "Bot": "Goodbye, abhishek. Take care.",
      "sentiment": 1,
      "booking": null,
      "topics_covered": "farewell",
      "contextual_accuracy": "98%",
      "bot_response_time": "1.9 sec",
      "speech_rate": 215
    }
  ]

  constructor() { }

  getBotQuery() {
    return this.botResponse;
  }
}
