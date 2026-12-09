
# Overview

Software projects need a clear way to manage change and communicate what has been updated. Versioning helps developers and users understand the impact of new releases, while licensing defines how software can be used, modified, and shared.

This topic covers:

- Semantic Versioning
- Major, minor, and patch updates
- Software licensing concepts
- Common licensing models
- The MIT License as a practical example

## Task 1: Semantic Versioning

This section focuses on how software version numbers communicate the type and impact of changes.

### Semantic Versioning Format

Semantic Versioning follows the format:

MAJOR.MINOR.PATCH

Examples:
- 1.0.0
- 1.2.3
- 2.1.4

### Meaning of each number

- MAJOR: breaking or incompatible changes
- MINOR: new features added in a backward-compatible way
- PATCH: bug fixes and minor improvements without breaking compatibility

### Major Version Update

A major version update indicates a breaking change. Existing users may need to change their code or configuration to work with the new version.

### Minor Version Update

A minor version update adds new functionality while keeping backward compatibility. This is typically safe for most users.

### Patch Version Update

A patch version update fixes bugs or resolves issues without changing the public behavior of the software in a disruptive way.

### Summary

Proper semantic versioning helps teams:
- communicate change clearly
- reduce confusion for users
- manage dependencies more safely
- plan upgrades and migrations more effectively

## Task 2: Software Licensing

This section introduces software licensing and explains why licensing matters in open-source and commercial software development.

### Why licenses matter

A software license defines:
- how software may be used
- whether it can be modified
- whether it can be redistributed
- whether others can contribute changes

### Advantages of Open Source Licensing

- encourages collaboration and reuse
- supports community development
- improves transparency and trust
- allows others to learn from, test, and improve the software

### Disadvantages of Open Source Licensing

- can create legal and compliance complexity
- may require proper attribution and documentation
- some licenses have restrictions that affect commercial use
- contributors need to understand license obligations before using or modifying code

## MIT License

The MIT License is one of the most commonly used open-source licenses because it is simple, permissive, and widely accepted.

Key characteristics:
- allows use, modification, and distribution
- requires license and copyright notice to remain included
- is easy for developers and companies to adopt
- is suitable for both open-source and commercial projects

The MIT License is a popular choice because it balances flexibility with legal clarity.

## References

- Open Source Initiative - MIT License: https://opensource.org/licenses/MIT
- Course materials included in the PDF for this topic

## Conclusion

Versioning and licensing are essential parts of modern software engineering. Versioning helps communicate the impact of updates, while licensing defines the legal rules for using and sharing software. Together, they support maintainability, collaboration, and responsible software distribution.
