
using System;
using System.Collections.Generic;

namespace MyFullStackApp.Models
{
    public class LoanApplication
    {
        public string Id { get; set; } = string.Empty;
        public string UserId { get; set; } = string.Empty;
        public string UserName { get; set; } = string.Empty;
        public string UserEmail { get; set; } = string.Empty;
        public string LoanType { get; set; } = string.Empty; // Personal, Vehicle, Consumer, Education
        public decimal Amount { get; set; }
        public string Purpose { get; set; } = string.Empty;
        public int Tenure { get; set; }
        public string Status { get; set; } = "Pending"; // Pending, Approved, Rejected, In Progress
        public string? RejectionReason { get; set; }
        public DateTime AppliedDate { get; set; }
        public LoanDocuments Documents { get; set; } = new();
        public bool KycVerified { get; set; }
    }

    public class LoanDocuments
    {
        public string? PanCard { get; set; }
        public string? AadharCard { get; set; }
        public string? SalarySlip { get; set; }
        public string? IncomeCertificate { get; set; }
        public string? DrivingLicense { get; set; }
        public string? DealerAssurity { get; set; }
        public string? ProductInvoice { get; set; }
        public string? BonafideCertificate { get; set; }
        public string? FeesStructure { get; set; }
    }
}
