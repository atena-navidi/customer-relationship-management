import Customer from "@/models/Customer";
import connectDB from "@/utils/connectDB";

export default async function handler(req, res) {
  try {
    await connectDB();
    res.status(200).json({ message: "Customer API is working" });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
    return;
  }

  if (req.method === "POST") {
    const data = req.body.data;

    if (!data.name || !data.lastName || !data.email) {
      return res
        .status(400)
        .json({
          status: "failed",
          message: "Name, Last Name and Email are required",
        });
    }

    try {
      const customer = await Customer.create(data);
      res.status(201).json({ status: "success", data: customer });
    } catch (error) {
      console.log(error);
      res
        .status(500)
        .json({ status: "failed", message: "Error in storing data" });
    }
  }
}
