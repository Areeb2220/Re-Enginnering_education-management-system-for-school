import axios from 'axios';

async function testPost() {
  try {
    const res = await axios.post('http://localhost:5000/api/students', {
      legacyId: "AB-022",
      firstName: "Test",
      lastName: "User",
      grade: 10,
      age: 15,
      contact: "1234567890",
      address: "123 Main St",
      dob: "2010-01-01"
    });
    console.log("Success:", res.data);
  } catch (err) {
    if (err.response) {
      console.log("Response status:", err.response.status);
      console.log("Response data:", err.response.data);
    } else if (err.request) {
      console.log("No response received:", err.message);
    } else {
      console.log("Axios error:", err.message);
    }
  }
}

testPost();
