# Tutor page in the style of the reference (Egypt, fixed package price)

## What you will see

**Find a Tutor page (`/book-tutor`, redesigned)**
- Big heading: "English Tutors in Egypt for private classes" and a short intro line.
- One clear price banner for everyone: **2,000 EGP for a package of 8 classes**. Tutor cards show no prices.
- Simple filters: "I want to learn" (General, Conversation, IELTS, Kids...), "I'm available" (morning / afternoon / evening), and a name/keyword search. No country or price filters, because every tutor is from Egypt.
- Tutor cards like the reference: photo on the left; name with an Egypt flag; specialty; languages spoken; a short highlight tag; first lines of the introduction plus "Learn more"; rating, reviews, students and lessons numbers; buttons **Book 8-class package** and **Send message**.
- On wider screens, hovering or selecting a card shows the tutor's video on the right with **View full schedule** and **See [name]'s profile**. Tutors without a video show their photo there.

**Tutor profile page (`/tutors/:id`)**
- Large photo, name, Egypt flag, specialties, languages, full introduction.
- Their video, when they added one.
- Ratings and reviews, free times, and the package booking button.

**Tutor's own editor (signed-in teachers)**
- Upload a photo, add a video link (YouTube, optional), headline, specialties, languages and introduction.

**Booking the package**
- The student taps "Book 8-class package", picks online or at the club, pays 2,000 EGP by InstaPay or Vodafone Cash, and enters the transfer reference.
- Staff or the tutor confirm the payment. The student then has 8 classes with that tutor, and each class booked from the tutor's free times uses one. The student sees how many classes are left.

## Technical details
- Migration: add `video_url`, `headline`, `languages` to `tutor_profiles`. New `tutor_packages` table (student, teacher, classes_total 8, classes_used, price 2000, payment method/ref, status pending|confirmed|cancelled), with grants and RLS: students see their own, teacher/staff can confirm.
- `book_tutor_package` RPC creates a pending package and notifies the teacher. `book_tutor_slot` updated to require a confirmed package with classes left and use one class. Remove the per-slot price from the screen; keep the column for history.
- Extend `get_tutors()` with video_url, headline, languages, student count and lesson count from confirmed bookings, keeping the `is_listed` filter.
- New `src/pages/TutorProfile.tsx`, route `/tutors/:id`; split `BookTutor.tsx` into card and filter components; "Send message" opens the existing in-app messages (direct conversation).
- YouTube links turned into privacy-friendly embeds; videos are only links, no file uploads.
- Uses the existing heritage colours and fonts, not the pink from the reference.

## Still needed from you
- The real InstaPay and Vodafone Cash numbers (01554901390 is used for now).
- Whether teachers may show real photos (project notes currently say cartoon drawings).
