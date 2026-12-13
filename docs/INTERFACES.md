# Interface split

The public site now presents three separate journeys:

## Client space

The home page, `/services`, `/services/data`, `/security` and `/contact` are the client-facing path. Video, web and automation remain available under “Other services”.

## Annotator space

`/for-annotators` is the orientation page for candidates. It explains the selection process and links to the detailed form at `/join-annotator-network` and the candidate account at `/candidate-login`. Existing candidate account, verification, reset, test and account URLs remain unchanged.

## Admin space

`/admin` is a private, no-index administration area protected by authentication. It is intentionally not included in the public navigation. CV downloads, exports and candidate actions use the same protected route family.

This is a presentation and navigation split within the existing Express application. It does not create a second deployment or duplicate the database, mail, scoring or security mechanisms.
