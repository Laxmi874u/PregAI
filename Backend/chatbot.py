def get_response(q):
    q = q.lower()

    # DIET
    if any(word in q for word in ["food", "diet", "eat", "nutrition"]):
        return "Eat fruits, vegetables, milk, eggs, dal, nuts and drink plenty of water."

    if any(word in q for word in ["fruit"]):
        return "Apples, bananas, oranges, pomegranate and mango are good during pregnancy."

    if "water" in q:
        return "Drink at least 8–10 glasses of water daily."

    # SYMPTOMS
    if any(word in q for word in ["nausea", "vomiting", "morning sickness"]):
        return "Eat small meals, avoid oily food and drink ginger tea."

    if any(word in q for word in ["fatigue", "tired", "weak"]):
        return "Get enough rest, eat iron rich food and consult doctor if needed."

    if "pain" in q or "back pain" in q:
        return "Mild pain is normal, but severe pain requires medical attention."

    if "headache" in q:
        return "Stay hydrated and avoid stress. Consult doctor if headache is severe."

    # EXERCISE
    if "exercise" in q or "yoga" in q:
        return "Walking, light yoga and stretching are safe during pregnancy."

    if "walk" in q:
        return "Walking 20–30 minutes daily is good for pregnant women."

    # MEDICINE
    if "medicine" in q or "tablet" in q:
        return "Never take medicine without doctor’s advice during pregnancy."

    if "paracetamol" in q:
        return "Paracetamol is generally safe but consult your doctor first."

    # DOCTOR
    if "doctor" in q or "gynecologist" in q:
        return "Consult a certified gynecologist regularly."

    if "checkup" in q:
        return "Regular prenatal checkups are very important."

    # BABY
    if "baby movement" in q:
        return "Baby movement usually starts around 18–20 weeks."

    if "ultrasound" in q:
        return "Ultrasound scans are safe and important during pregnancy."

    # DELIVERY
    if "delivery" in q:
        return "Both normal and cesarean delivery are safe based on medical condition."

    # DEFAULT
    return "I can help with pregnancy diet, symptoms, exercise, medicine and doctor guidance."
