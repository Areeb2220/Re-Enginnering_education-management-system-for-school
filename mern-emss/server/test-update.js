import axios from 'axios';

async function testUpdate() {
  try {
    const res = await axios.get('http://localhost:5001/api/teachers');
    const teachers = res.data;
    if (teachers.length === 0) {
      console.log('No teachers found');
      return;
    }
    
    const firstTeacher = teachers[0];
    console.log('Original Teacher ID:', firstTeacher._id);

    const payload = {
      ...firstTeacher,
      firstName: 'UPDATED'
    };
    const updateRes = await axios.put(`http://localhost:5001/api/teachers/${firstTeacher._id}`, payload);
    console.log('Updated Teacher Response:', updateRes.data);

  } catch (err) {
    console.error('FULL ERROR:', err);
    if (err.response) {
      console.error('Response Status:', err.response.status);
      console.error('Response Data:', err.response.data);
    }
  }
}

testUpdate();
