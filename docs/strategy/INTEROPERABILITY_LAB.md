# Open Authentication Interoperability Lab

Proposed pilot; not a certification service or accreditation claim. Target: April–June 2027, subject to capacity.

## Test design

Use isolated disposable environments, synthetic identities and pinned product versions. Record distribution, license tier, configuration, protocol role, dependencies, commands and expected results.

| Protocol | Positive test | Negative test |
| --- | --- | --- |
| LDAP | Directory bind and application login | Invalid credentials rejected |
| OIDC | RP login with a valid issuer and token | Invalid issuer or audience rejected |
| SAML | SP login with valid signed assertion | Invalid signature or expired assertion rejected |

Record whether integration is native or bundled and available without payment. Test results are evidence, not automatic badge eligibility. Apply the [certification specification](/docs/spec) independently.

## Exit criteria

Publish reproducible setup instructions, versioned test cases, sanitized evidence, limitations and reviewed results. No real credentials or personal data. Pilot acceptance requires maintainer review.
