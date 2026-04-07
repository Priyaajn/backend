import appointmentModel from "../models/appointmentModel.js";

const bookAppointment = async (req, res) => {
  try {
    const data = req.body;

    console.log("Incoming Data:", data); // 🔍 debug

    if (!data) {
      return res.status(400).json({ success: false, message: "No data received" });
    }

    const appointmentData = {
      userId: data.userId || "",
      docId: data.docId || "",
      slotDate: data.slotDate || "",
      slotTime: data.slotTime || "",
      userData: data.userData || {},
      docData: data.docData || {},
      amount: data.amount || 0,
      date: Date.now(),

      // ✅ safe email
      email: data?.userData?.email || ""
    };

console.log("EMAIL:", userData?.email);    const newAppointment = new appointmentModel(appointmentData);
    await newAppointment.save();

    res.json({ success: true, message: "Appointment Booked" });

  } catch (error) {
    console.log("BOOK ERROR:", error); // 🔥 VERY IMPORTANT
    res.status(500).json({ success: false, message: error.message });
  }
};

export { bookAppointment };