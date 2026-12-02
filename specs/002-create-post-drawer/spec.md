# Feature Specification: Create Post Drawer

**Feature Branch**: `002-create-post-drawer`

**Created**: 2026-12-02

**Status**: Draft

**Input**: User description: "Add functionality to create new Post from the Posts page using the 'Create new post' button. The new postdata should persist in the backend. The Create Post UI should be displayed in a Drawer on right hand side of the page. The created post should be displayed in the post list after creation. Error snackbar should be displayed in case of error else a success snackbar. The Post form should contain title input, content text area, category select control with 3 options, featured checkbox and submit button. The button should be disabled when form is in submitting state and required fields are not filled. Drawer should not close in case of error. Featured posts should be displayed on Home Page."

## Clarifications

### Session 2026-12-02

- Q: Which three categories should the "Category" select offer? → A: Technology, Design, Lifestyle
- Q: When the drawer is closed with unsaved input, should it confirm first? → A: No; close immediately and discard the text

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Create a post from the Posts page (Priority: P1)

A visitor on the Posts page selects "Create new post". A drawer slides in from the right-hand side of the page containing a form with a title, a content area, a category choice, a "featured" checkbox, and a submit button. After filling the required fields and submitting, the post is saved, the drawer closes, a success snackbar appears, and the new post is visible in the post list.

**Why this priority**: This is the core of the feature. Without it, no new content can be added to the blog.

**Independent Test**: Open the Posts page, select "Create new post", fill in the title, content, and category, submit, and confirm that the drawer closes, a success snackbar appears, the post shows in the list, and it is still there after reloading the page.

**Acceptance Scenarios**:

1. **Given** the Posts page is open, **When** the user selects "Create new post", **Then** a drawer opens on the right-hand side of the page with an empty form (title, content, category, featured checkbox unchecked, submit button).
2. **Given** the form is open and all required fields are filled, **When** the user submits, **Then** the post is saved, the drawer closes, a success snackbar is shown, and the new post appears in the post list.
3. **Given** a post was just created, **When** the user reloads the Posts page, **Then** the post is still listed (it was permanently saved).
4. **Given** the drawer is open, **When** the user dismisses it without submitting, **Then** nothing is saved and the post list is unchanged.
5. **Given** the user previously closed the drawer with unsent input, **When** they open it again, **Then** the form is empty.

---

### User Story 2 - Clear form validation and submission feedback (Priority: P1)

While filling the form, the user always knows whether it can be submitted. The submit button is unavailable until every required field has a value, and it is also unavailable while a submission is in progress so a post cannot be created twice.

**Why this priority**: It prevents incomplete and duplicate posts, and is explicitly required.

**Independent Test**: Open the form and confirm the submit button is disabled; fill the fields one by one and confirm it becomes enabled only when all required fields are filled; submit and confirm it is disabled until the request finishes.

**Acceptance Scenarios**:

1. **Given** the form is freshly opened, **When** no field is filled, **Then** the submit button is disabled.
2. **Given** some but not all required fields are filled, **When** the user views the form, **Then** the submit button remains disabled.
3. **Given** all required fields are filled, **When** the user views the form, **Then** the submit button is enabled.
4. **Given** the user has submitted the form, **When** the save is still in progress, **Then** the submit button is disabled and cannot trigger a second submission.
5. **Given** a field contains only blank space, **When** the user views the form, **Then** it is treated as not filled.

---

### User Story 3 - Recover from a failed save (Priority: P2)

If saving fails (for example, the backend is unreachable), the user sees an error snackbar and the drawer stays open with everything they typed, so they can try again without re-entering anything.

**Why this priority**: Failures are inevitable; losing the user's writing would be a poor experience, and the behavior is explicitly required.

**Independent Test**: Make the backend unavailable, submit a valid form, and confirm an error snackbar appears, the drawer stays open, the entered values are preserved, and a retry succeeds once the backend is available again.

**Acceptance Scenarios**:

1. **Given** the form is valid and the backend cannot save the post, **When** the user submits, **Then** an error snackbar is shown and the drawer remains open.
2. **Given** a save has failed, **When** the user looks at the form, **Then** all previously entered values are still present and the submit button is enabled again.
3. **Given** a save has failed, **When** the user submits again and it succeeds, **Then** the success snackbar is shown, the drawer closes, and the post appears in the list.
4. **Given** a save has failed, **When** the user views the post list, **Then** no partial or duplicate post appears.

---

### User Story 4 - Featured posts show on the Home page (Priority: P2)

A post created with "Featured" checked appears among the featured posts on the Home page. A post created without it appears on the Posts page only.

**Why this priority**: It connects the new creation flow to the existing landing page, and is explicitly required.

**Independent Test**: Create one featured and one non-featured post, open the Home page, and confirm only the featured one is shown there while both are on the Posts page.

**Acceptance Scenarios**:

1. **Given** a post is created with "Featured" checked, **When** the user opens the Home page, **Then** the post appears in the featured posts.
2. **Given** a post is created with "Featured" unchecked, **When** the user opens the Home page, **Then** the post does not appear there, but it does appear on the Posts page.
3. **Given** more featured posts exist than the Home page can show, **When** the user opens the Home page, **Then** the most recently created featured posts are shown first, up to the Home page limit.

---

### Edge Cases

- The user presses submit repeatedly and quickly: only one post is created.
- The title or content is very long: the form accepts it up to a defined limit, and the saved post displays without breaking the page layout.
- A required field contains only spaces: it counts as empty and the submit button stays disabled.
- The user closes the drawer while a save is in progress: the outcome (success or error snackbar) is still reported, and a successful save still adds the post to the list.
- The post list is on a page other than the first when a post is created: the user sees the new post in the list (newest posts appear first, so the list returns to the first page).
- The backend is unreachable when the Posts page loads: the existing error state is shown and the "Create new post" button still opens the form.
- The Posts page has no posts yet: the first created post replaces the empty state.
- The drawer is opened on a small mobile screen: it uses the full width of the screen and remains fully usable; on larger screens it is a side drawer on the right.
- A snackbar is shown and the user navigates away: the snackbar does not persist beyond a few seconds.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: Selecting "Create new post" on the Posts page MUST open a drawer that slides in from the right-hand side of the page, without navigating away from the Posts page.
- **FR-002**: The form MUST contain exactly these fields: a title (single-line text input), content (multi-line text area), a category (selection from exactly 3 options), a "Featured" checkbox (unchecked by default), and a submit button.
- **FR-003**: Title, content, and category MUST be required. "Featured" is optional.
- **FR-004**: The submit button MUST be disabled while any required field is empty or contains only blank space.
- **FR-005**: The submit button MUST be disabled while a submission is in progress, and only one post MUST be created per submission.
- **FR-006**: On submit, the new post MUST be saved permanently in the backend, so it remains after the page is reloaded.
- **FR-007**: After a successful save, the system MUST close the drawer, show a success snackbar, and show the new post in the post list without a manual reload.
- **FR-008**: If saving fails, the system MUST show an error snackbar, keep the drawer open, and keep all entered values.
- **FR-009**: Success and error snackbars MUST be non-blocking notices that disappear on their own after a short time and can also be dismissed by the user, and they MUST be visually distinguishable from each other.
- **FR-010**: The user MUST be able to close the drawer without saving (for example with a close control or by dismissing it), and reopening it MUST show an empty form. Closing MUST happen immediately and discard any unsaved input, with no confirmation prompt.
- **FR-011**: Closing the drawer while a save is in progress MUST NOT cancel the save; its result MUST still be reported.
- **FR-012**: Posts created with "Featured" checked MUST appear in the featured posts on the Home page (most recent first, up to the existing limit of 6). Posts created without it MUST NOT appear there.
- **FR-013**: Newly created posts MUST be listed on the Posts page with the newest first, with the existing paging behavior (10 per page) unchanged.
- **FR-014**: Each saved post MUST record its title, content, category, featured flag, and creation date.
- **FR-015**: The drawer and form MUST be usable on mobile, tablet, laptop, and monitor screens, in both light and dark themes, and with keyboard only (focus moves into the drawer when it opens and returns to the "Create new post" button when it closes; every field and button has an accessible label).
- **FR-016**: The form MUST show a clear validation hint for a required field the user has left empty after interacting with it.
- **FR-017**: There is no user authentication, so any visitor can create posts. The existing placeholder page for creating posts is no longer needed once this feature is in place.

### Key Entities _(include if feature involves data)_

- **Post**: A blog entry shown in lists. Existing attributes (title, summary, image, author, date, featured flag) are extended with **content** (the full body text entered by the user) and **category** (one of three options). Posts created by this feature have a title, content, category, featured flag, and creation date; the image and author are not collected by the form and are shown only when present. In lists, the content is shown as a short excerpt in place of a separately written summary.
- **Category**: One of exactly three fixed options a post belongs to: Technology, Design, or Lifestyle.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: A user can create a post, from clicking "Create new post" to seeing it in the list, in under 1 minute for a short post.
- **SC-002**: After a successful submission, the new post is visible in the list within 2 seconds, with no manual reload.
- **SC-003**: 100% of created posts are still present after reloading the page.
- **SC-004**: In 100% of attempts to submit with a missing required field, or while a save is in progress, the submit button is disabled, so no incomplete or duplicate posts are created.
- **SC-005**: In 100% of failed saves, the drawer stays open and every entered value is preserved, so users can retry without retyping.
- **SC-006**: Every submission produces exactly one visible outcome message (success or error) within 5 seconds of the save finishing.
- **SC-007**: The drawer and form remain fully usable, with no horizontal scrolling or overlapping controls, on screen widths from 320 px to 2560 px.
- **SC-008**: Every featured post created appears on the Home page, subject to the limit of 6, and no non-featured post appears there.

## Assumptions

- The three category options are "Technology", "Design", and "Lifestyle" (confirmed in clarification); they are kept in one place so they can be changed later without affecting the rest of the feature.
- Category is required, so the form starts with no category selected and the user must choose one.
- Field limits default to a title of up to 120 characters and content of up to 5,000 characters; the form prevents or flags input beyond these limits.
- Content is plain text; formatting, images, and drafts are out of scope.
- Editing and deleting posts, and uploading images or entering an author, are out of scope.
- The existing backend (the same data service used by the rest of the site) stores the posts; no new service is introduced. Posts created by this feature are saved to that service's data file.
- Newest posts appear first, so a created post always shows up on the first page of the list.
- A created post gets the current date as its publish date.
- The existing Home page behavior (up to 6 featured posts, loading, empty, and error states) is reused; this feature ensures newly created posts flow into it.
- No new npm packages are installed; the feature uses only the packages already in the project, consistent with the project constitution.
