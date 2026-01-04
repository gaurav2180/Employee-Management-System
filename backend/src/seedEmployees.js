import mongoose from "mongoose";
import Employee from './models/Employee.js';
import dotenv from "dotenv";

dotenv.config();

const employees = [
  { employeeId: "EMP0001", name: "Rajesh Kumar", email: "rajesh.kumar@company.com", phone: "+91 98765 43210", department: "Engineering", role: "Senior Developer", salary: 950000, joiningDate: "2020-01-15", address: "MG Road, Bangalore, Karnataka 560001" },
  { employeeId: "EMP0002", name: "Priya Sharma", email: "priya.sharma@company.com", phone: "+91 98765 43211", department: "HR", role: "HR Manager", salary: 850000, joiningDate: "2019-03-22", address: "Connaught Place, New Delhi 110001" },
  { employeeId: "EMP0003", name: "Amit Patel", email: "amit.patel@company.com", phone: "+91 98765 43212", department: "Finance", role: "Finance Manager", salary: 1100000, joiningDate: "2018-07-10", address: "Nariman Point, Mumbai, Maharashtra 400021" },
  { employeeId: "EMP0004", name: "Sneha Reddy", email: "sneha.reddy@company.com", phone: "+91 98765 43213", department: "Marketing", role: "Marketing Manager", salary: 900000, joiningDate: "2020-05-18", address: "Jubilee Hills, Hyderabad, Telangana 500033" },
  { employeeId: "EMP0005", name: "Vikram Singh", email: "vikram.singh@company.com", phone: "+91 98765 43214", department: "Sales", role: "Sales Manager", salary: 950000, joiningDate: "2019-11-05", address: "Park Street, Kolkata, West Bengal 700016" },
  
  { employeeId: "EMP0006", name: "Ananya Iyer", email: "ananya.iyer@company.com", phone: "+91 98765 43215", department: "Engineering", role: "Developer", salary: 650000, joiningDate: "2021-02-14", address: "Indiranagar, Bangalore, Karnataka 560038" },
  { employeeId: "EMP0007", name: "Rahul Gupta", email: "rahul.gupta@company.com", phone: "+91 98765 43216", department: "Finance", role: "Accountant", salary: 550000, joiningDate: "2021-06-20", address: "Sector 18, Noida, Uttar Pradesh 201301" },
  { employeeId: "EMP0008", name: "Kavya Menon", email: "kavya.menon@company.com", phone: "+91 98765 43217", department: "Marketing", role: "Content Writer", salary: 450000, joiningDate: "2022-01-10", address: "Marine Drive, Kochi, Kerala 682031" },
  { employeeId: "EMP0009", name: "Arjun Nair", email: "arjun.nair@company.com", phone: "+91 98765 43218", department: "Sales", role: "Sales Executive", salary: 500000, joiningDate: "2022-03-25", address: "Anna Nagar, Chennai, Tamil Nadu 600040" },
  { employeeId: "EMP0010", name: "Divya Desai", email: "divya.desai@company.com", phone: "+91 98765 43219", department: "HR", role: "Recruiter", salary: 480000, joiningDate: "2021-09-12", address: "CG Road, Ahmedabad, Gujarat 380009" },
  
  { employeeId: "EMP0011", name: "Karan Malhotra", email: "karan.malhotra@company.com", phone: "+91 98765 43220", department: "Engineering", role: "Tech Lead", salary: 1200000, joiningDate: "2017-04-08", address: "Koramangala, Bangalore, Karnataka 560034" },
  { employeeId: "EMP0012", name: "Pooja Chopra", email: "pooja.chopra@company.com", phone: "+91 98765 43221", department: "Marketing", role: "Designer", salary: 580000, joiningDate: "2020-10-15", address: "Rajouri Garden, New Delhi 110027" },
  { employeeId: "EMP0013", name: "Sanjay Rao", email: "sanjay.rao@company.com", phone: "+91 98765 43222", department: "Finance", role: "Financial Analyst", salary: 720000, joiningDate: "2019-12-01", address: "Banjara Hills, Hyderabad, Telangana 500034" },
  { employeeId: "EMP0014", name: "Neha Agarwal", email: "neha.agarwal@company.com", phone: "+91 98765 43223", department: "Engineering", role: "QA Engineer", salary: 620000, joiningDate: "2021-07-22", address: "Salt Lake, Kolkata, West Bengal 700064" },
  { employeeId: "EMP0015", name: "Manish Joshi", email: "manish.joshi@company.com", phone: "+91 98765 43224", department: "Sales", role: "Account Manager", salary: 780000, joiningDate: "2020-08-30", address: "Powai, Mumbai, Maharashtra 400076" },
  
  { employeeId: "EMP0016", name: "Ritika Bansal", email: "ritika.bansal@company.com", phone: "+91 98765 43225", department: "HR", role: "HR Executive", salary: 420000, joiningDate: "2022-05-18", address: "Vaishali, Ghaziabad, Uttar Pradesh 201010" },
  { employeeId: "EMP0017", name: "Aditya Verma", email: "aditya.verma@company.com", phone: "+91 98765 43226", department: "Engineering", role: "Developer", salary: 680000, joiningDate: "2021-11-08", address: "Whitefield, Bangalore, Karnataka 560066" },
  { employeeId: "EMP0018", name: "Ishita Sen", email: "ishita.sen@company.com", phone: "+91 98765 43227", department: "Marketing", role: "SEO Specialist", salary: 520000, joiningDate: "2021-04-12", address: "Ballygunge, Kolkata, West Bengal 700019" },
  { employeeId: "EMP0019", name: "Rohan Kapoor", email: "rohan.kapoor@company.com", phone: "+91 98765 43228", department: "Sales", role: "Sales Executive", salary: 510000, joiningDate: "2022-07-05", address: "Saket, New Delhi 110017" },
  { employeeId: "EMP0020", name: "Shruti Pillai", email: "shruti.pillai@company.com", phone: "+91 98765 43229", department: "Finance", role: "Accountant", salary: 560000, joiningDate: "2021-10-20", address: "Navi Mumbai, Maharashtra 400614" },
  
  { employeeId: "EMP0021", name: "Nikhil Saxena", email: "nikhil.saxena@company.com", phone: "+91 98765 43230", department: "Engineering", role: "Senior Developer", salary: 920000, joiningDate: "2018-09-14", address: "Electronic City, Bangalore, Karnataka 560100" },
  { employeeId: "EMP0022", name: "Tanvi Mehta", email: "tanvi.mehta@company.com", phone: "+91 98765 43231", department: "Marketing", role: "Content Writer", salary: 460000, joiningDate: "2022-02-28", address: "Satellite, Ahmedabad, Gujarat 380015" },
  { employeeId: "EMP0023", name: "Varun Khanna", email: "varun.khanna@company.com", phone: "+91 98765 43232", department: "Sales", role: "Sales Manager", salary: 980000, joiningDate: "2019-06-11", address: "Punjabi Bagh, New Delhi 110026" },
  { employeeId: "EMP0024", name: "Megha Jain", email: "megha.jain@company.com", phone: "+91 98765 43233", department: "HR", role: "Recruiter", salary: 490000, joiningDate: "2021-12-15", address: "Jayanagar, Bangalore, Karnataka 560011" },
  { employeeId: "EMP0025", name: "Kunal Shah", email: "kunal.shah@company.com", phone: "+91 98765 43234", department: "Finance", role: "Financial Analyst", salary: 730000, joiningDate: "2020-03-07", address: "Andheri, Mumbai, Maharashtra 400053" },
  
  { employeeId: "EMP0026", name: "Anjali Yadav", email: "anjali.yadav@company.com", phone: "+91 98765 43235", department: "Engineering", role: "Developer", salary: 670000, joiningDate: "2021-08-19", address: "Gomti Nagar, Lucknow, Uttar Pradesh 226010" },
  { employeeId: "EMP0027", name: "Siddharth Bose", email: "siddharth.bose@company.com", phone: "+91 98765 43236", department: "Marketing", role: "Designer", salary: 590000, joiningDate: "2020-11-23", address: "New Town, Kolkata, West Bengal 700156" },
  { employeeId: "EMP0028", name: "Aarti Mishra", email: "aarti.mishra@company.com", phone: "+91 98765 43237", department: "Sales", role: "Account Manager", salary: 760000, joiningDate: "2020-05-09", address: "Viman Nagar, Pune, Maharashtra 411014" },
  { employeeId: "EMP0029", name: "Gaurav Tiwari", email: "gaurav.tiwari@company.com", phone: "+91 98765 43238", department: "Engineering", role: "QA Engineer", salary: 630000, joiningDate: "2021-03-16", address: "Aliganj, Lucknow, Uttar Pradesh 226024" },
  { employeeId: "EMP0030", name: "Swati Kulkarni", email: "swati.kulkarni@company.com", phone: "+91 98765 43239", department: "HR", role: "HR Executive", salary: 430000, joiningDate: "2022-06-01", address: "Kothrud, Pune, Maharashtra 411038" },
  
  { employeeId: "EMP0031", name: "Abhishek Pandey", email: "abhishek.pandey@company.com", phone: "+91 98765 43240", department: "Finance", role: "Accountant", salary: 570000, joiningDate: "2021-09-25", address: "Hazratganj, Lucknow, Uttar Pradesh 226001" },
  { employeeId: "EMP0032", name: "Ria Das", email: "ria.das@company.com", phone: "+91 98765 43241", department: "Marketing", role: "SEO Specialist", salary: 530000, joiningDate: "2021-05-14", address: "Gachibowli, Hyderabad, Telangana 500032" },
  { employeeId: "EMP0033", name: "Harsh Sinha", email: "harsh.sinha@company.com", phone: "+91 98765 43242", department: "Sales", role: "Sales Executive", salary: 520000, joiningDate: "2022-04-20", address: "Boring Road, Patna, Bihar 800001" },
  { employeeId: "EMP0034", name: "Nidhi Bhatia", email: "nidhi.bhatia@company.com", phone: "+91 98765 43243", department: "Engineering", role: "Developer", salary: 690000, joiningDate: "2021-01-11", address: "Sector 62, Noida, Uttar Pradesh 201309" },
  { employeeId: "EMP0035", name: "Yash Agrawal", email: "yash.agrawal@company.com", phone: "+91 98765 43244", department: "Finance", role: "Financial Analyst", salary: 740000, joiningDate: "2020-07-18", address: "Civil Lines, Jaipur, Rajasthan 302006" },
  
  { employeeId: "EMP0036", name: "Deepika Rao", email: "deepika.rao@company.com", phone: "+91 98765 43245", department: "Marketing", role: "Marketing Manager", salary: 910000, joiningDate: "2019-10-05", address: "Madhapur, Hyderabad, Telangana 500081" },
  { employeeId: "EMP0037", name: "Aakash Kumar", email: "aakash.kumar@company.com", phone: "+91 98765 43246", department: "Sales", role: "Sales Manager", salary: 960000, joiningDate: "2019-08-22", address: "Fraser Town, Bangalore, Karnataka 560005" },
  { employeeId: "EMP0038", name: "Simran Kaur", email: "simran.kaur@company.com", phone: "+91 98765 43247", department: "HR", role: "HR Manager", salary: 870000, joiningDate: "2018-12-10", address: "Model Town, Ludhiana, Punjab 141002" },
  { employeeId: "EMP0039", name: "Vishal Bhatt", email: "vishal.bhatt@company.com", phone: "+91 98765 43248", department: "Engineering", role: "Tech Lead", salary: 1180000, joiningDate: "2017-11-28", address: "HSR Layout, Bangalore, Karnataka 560102" },
  { employeeId: "EMP0040", name: "Pallavi Nambiar", email: "pallavi.nambiar@company.com", phone: "+91 98765 43249", department: "Finance", role: "Finance Manager", salary: 1090000, joiningDate: "2018-05-16", address: "Thane West, Thane, Maharashtra 400601" },
  
  { employeeId: "EMP0041", name: "Ravi Shankar", email: "ravi.shankar@company.com", phone: "+91 98765 43250", department: "Engineering", role: "Senior Developer", salary: 940000, joiningDate: "2019-02-08", address: "Marathahalli, Bangalore, Karnataka 560037" },
  { employeeId: "EMP0042", name: "Aditi Chatterjee", email: "aditi.chatterjee@company.com", phone: "+91 98765 43251", department: "Marketing", role: "Content Writer", salary: 470000, joiningDate: "2022-08-12", address: "Dum Dum, Kolkata, West Bengal 700074" },
  { employeeId: "EMP0043", name: "Mohit Saini", email: "mohit.saini@company.com", phone: "+91 98765 43252", department: "Sales", role: "Account Manager", salary: 790000, joiningDate: "2020-09-30", address: "Malviya Nagar, Jaipur, Rajasthan 302017" },
  { employeeId: "EMP0044", name: "Tanya Kapoor", email: "tanya.kapoor@company.com", phone: "+91 98765 43253", department: "HR", role: "Recruiter", salary: 500000, joiningDate: "2021-11-22", address: "Dwarka, New Delhi 110075" },
  { employeeId: "EMP0045", name: "Akshay Dubey", email: "akshay.dubey@company.com", phone: "+91 98765 43254", department: "Engineering", role: "QA Engineer", salary: 640000, joiningDate: "2021-06-07", address: "Indore City, Indore, Madhya Pradesh 452001" },
  
  { employeeId: "EMP0046", name: "Preeti Mishra", email: "preeti.mishra@company.com", phone: "+91 98765 43255", department: "Finance", role: "Accountant", salary: 580000, joiningDate: "2021-10-14", address: "Aashiana, Lucknow, Uttar Pradesh 226012" },
  { employeeId: "EMP0047", name: "Rohit Saxena", email: "rohit.saxena@company.com", phone: "+91 98765 43256", department: "Marketing", role: "Designer", salary: 600000, joiningDate: "2020-12-05", address: "Vastrapur, Ahmedabad, Gujarat 380015" },
  { employeeId: "EMP0048", name: "Sakshi Verma", email: "sakshi.verma@company.com", phone: "+91 98765 43257", department: "Sales", role: "Sales Executive", salary: 530000, joiningDate: "2022-09-18", address: "Kankarbagh, Patna, Bihar 800020" },
  { employeeId: "EMP0049", name: "Ankit Arora", email: "ankit.arora@company.com", phone: "+91 98765 43258", department: "Engineering", role: "Developer", salary: 700000, joiningDate: "2021-04-03", address: "Sector 44, Gurgaon, Haryana 122003" },
  { employeeId: "EMP0050", name: "Shweta Reddy", email: "shweta.reddy@company.com", phone: "+91 98765 43259", department: "Marketing", role: "SEO Specialist", salary: 540000, joiningDate: "2021-07-29", address: "Kukatpally, Hyderabad, Telangana 500072" }
];

const seedEmployees = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    await Employee.deleteMany({});
    console.log("🗑️  Cleared existing employees");

    const result = await Employee.insertMany(employees);
    console.log(`\n🎉 Successfully added ${result.length} employees!`);
    
    console.log("\n📊 Department Distribution:");
    const deptCount = employees.reduce((acc, emp) => {
      acc[emp.department] = (acc[emp.department] || 0) + 1;
      return acc;
    }, {});
    Object.entries(deptCount).forEach(([dept, count]) => {
      console.log(`   ${dept}: ${count} employees`);
    });

    console.log("\n💰 Salary Range:");
    const salaries = employees.map(e => e.salary);
    console.log(`   Min: ₹${Math.min(...salaries).toLocaleString()}`);
    console.log(`   Max: ₹${Math.max(...salaries).toLocaleString()}`);
    console.log(`   Avg: ₹${Math.round(salaries.reduce((a,b) => a+b, 0) / salaries.length).toLocaleString()}`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
};

seedEmployees();
