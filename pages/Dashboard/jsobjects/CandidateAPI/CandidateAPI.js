export default {
  candidates: [
    {
      id: 1,
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      phone: "9876543210",
      role: "QA Engineer",
      experience: 3,
      location: "Pune",
      status: "Interview",
      stage: "L1 Round"
    },
    {
      id: 2,
      name: "Priya Singh",
      email: "priya@gmail.com",
      phone: "9876543211",
      role: "SDET",
      experience: 4,
      location: "Bangalore",
      status: "Offered",
      stage: "HR Round"
    }
  ],

  getCandidates() {
    return this.candidates;
  },

  addCandidate(newCandidate) {
    this.candidates.push(newCandidate);
    return this.candidates;
  }
};