# VI - Logging Exercise

This project contains my work for the DevOps Logging exercise.

The purpose of the exercise was to analyse `application.log` and `system.log`, identify the cause of the service failure, compare AI-generated analysis with my own findings, and reflect on logging practices in DevOps.

## Tasks

### Task 1 – AI-Assisted Log Analysis
Microsoft Copilot was used to analyse the provided log files.

The AI was asked to:
- explain what is happening
- identify the root cause
- explain the log levels

The exact prompts and AI responses are included in the appendix of the report.

### Task 2 – Verification of the AI Analysis
The log files were checked manually and compared with the AI conclusions.

The main confirmed issue was server memory exhaustion, which caused the Linux OOM Killer to terminate the `mysqld` process. This caused the database service to fail and the application to lose its database connection.

### Task 3 – Logging in DevOps
The final task discusses:
- why logs are important in DevOps
- what makes a good log message
- when debug logging can be harmful
- whether logging levels were used consistently

## Files

- `application.log` – application log file
- `system.log` – system log file
- `VI - Logging.pdf` – final report
- `README.md` – project description

## References

The report uses professional references from:
- OWASP Logging Cheat Sheet
- Microsoft Learn – LogLevel Enum

## Author

Tong Lin  
LAB University of Applied Sciences  
2026