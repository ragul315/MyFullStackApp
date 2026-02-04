
using MyFullStackApp.Models;

namespace MyFullStackApp.Services
{
    public class MockLoanService
    {
        private List<LoanApplication> _loans = new()
        {
            new LoanApplication
            {
                Id = "LA001",
                UserId = "user@example.com",
                UserName = "John Doe",
                UserEmail = "user@example.com",
                LoanType = "Personal",
                Amount = 500000,
                Purpose = "Home Renovation",
                Tenure = 24,
                Status = "Pending",
                AppliedDate = new DateTime(2026, 1, 15),
                Documents = new LoanDocuments
                {
                    PanCard = "pan_john.pdf",
                    AadharCard = "aadhar_john.pdf",
                    SalarySlip = "salary_slip.pdf",
                    IncomeCertificate = "income_cert.pdf"
                },
                KycVerified = true
            },
            new LoanApplication
            {
                Id = "LA002",
                UserId = "user@example.com",
                UserName = "John Doe",
                UserEmail = "user@example.com",
                LoanType = "Vehicle",
                Amount = 800000,
                Purpose = "Car Purchase",
                Tenure = 60,
                Status = "Approved",
                AppliedDate = new DateTime(2026, 1, 10),
                Documents = new LoanDocuments
                {
                    PanCard = "pan_john.pdf",
                    AadharCard = "aadhar_john.pdf",
                    DrivingLicense = "dl_john.pdf",
                    DealerAssurity = "dealer_letter.pdf"
                },
                KycVerified = true
            },
            new LoanApplication
            {
                Id = "LA003",
                UserId = "jane@example.com",
                UserName = "Jane Smith",
                UserEmail = "jane@example.com",
                LoanType = "Education",
                Amount = 1200000,
                Purpose = "Masters Degree",
                Tenure = 84,
                Status = "In Progress",
                AppliedDate = new DateTime(2026, 1, 20),
                Documents = new LoanDocuments
                {
                    PanCard = "pan_jane.pdf",
                    AadharCard = "aadhar_jane.pdf",
                    BonafideCertificate = "bonafide.pdf",
                    FeesStructure = "fees.pdf"
                },
                KycVerified = true
            }
        };

        public List<LoanApplication> GetLoans() => _loans;
        
        public List<LoanApplication> GetLoansByUser(string email) 
            => _loans.Where(l => l.UserEmail == email).ToList();
            
        public LoanApplication? GetLoan(string id) 
            => _loans.FirstOrDefault(l => l.Id == id);
            
        public void AddLoan(LoanApplication loan)
        {
            loan.Id = $"LA{_loans.Count + 1:000}";
            loan.AppliedDate = DateTime.Now;
            _loans.Add(loan);
        }
    }
}
