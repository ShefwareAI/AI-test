# AI-test

A static one-page website for a digital marketing agency, built with plain HTML, CSS and JavaScript. It has no build step and no dependencies.

## Features

- Responsive hero, services, process, stats, testimonials and contact sections
- Mobile navigation menu
- Scroll animations and animated counters
- Testimonial slider
- Contact form with client-side validation

## Project structure

```
AI-test/
├── index.html        # Page structure and content
├── css/
│   └── styles.css    # Styling and responsive layout
├── js/
│   └── script.js     # Menu, animations, slider and form validation
├── AgencySite/       # ASP.NET Core MVC version with a contact form and database
└── README.md
```

## Getting started

### Requirements

- A modern web browser (Chrome, Firefox, Edge or Safari)
- Optional: Python 3, Node.js or VS Code, if you prefer a local web server

### Option 1: Open the file directly

1. Download or clone the repository:
   ```bash
   git clone https://github.com/swsundar74-sketch/AI-test.git
   ```
2. Open the `AI-test` folder.
3. Double-click `index.html`, or drag it into your browser.

### Option 2: Run a local server

A local server is closer to how the site will behave when published.

**Python 3:**

```bash
cd AI-test
python -m http.server 8000
```

**Node.js:**

```bash
cd AI-test
npx serve .
```

**VS Code:** install the "Live Server" extension, then right-click `index.html` and choose *Open with Live Server*.

Then open <http://localhost:8000> (or the address shown by your tool) in your browser.

## Customising the site

- **Content:** edit the text, services, stats, testimonials and contact details in `index.html`. The current values are placeholders.
- **Colours and layout:** change the variables and rules in `css/styles.css`.
- **Behaviour:** adjust menu, animation and slider settings in `js/script.js`.

## Connecting the contact form

The form validates input and shows a thank-you message, but it does not send emails yet. To receive enquiries, connect a form service such as [Formspree](https://formspree.io) or [Netlify Forms](https://docs.netlify.com/forms/setup/). The comment in `js/script.js` shows where to add the submission code.

## Deployment

Because the site is static, you can host it on any static host, for example:

- **GitHub Pages:** in the repository settings, open *Pages*, choose the `main` branch and the root folder.
- **Netlify** or **Vercel:** drag the project folder in, or connect the repository.

## Before publishing

- Replace all placeholder text, including the agency name, email and phone number.
- Check the layout on both desktop and mobile widths.
- Connect a form service so enquiries reach you.

## ASP.NET Core MVC version (`AgencySite/`)

`AgencySite/` is an ASP.NET Core MVC app (.NET 10) with a home page, a contact form and a thank-you page. Enquiries are saved to a SQLite database file, `agency.db`, created automatically in the `AgencySite` folder on first run.

### Requirements

- [.NET 10 SDK](https://dotnet.microsoft.com/download) (check with `dotnet --version`)
- Optional: Visual Studio 2022 or later, or VS Code with the C# Dev Kit extension

### Run it

1. Open a terminal and go to the project folder:
   ```bash
   cd AgencySite
   ```
2. Restore the packages and run the app:
   ```bash
   dotnet restore
   dotnet run
   ```
3. Open the address shown in the terminal, for example `https://localhost:5001` or `http://localhost:5000`. Press `Ctrl+C` to stop the app.

If the browser warns about the HTTPS certificate, trust the development certificate once:

```bash
dotnet dev-certs https --trust
```

Visual Studio users can press **F5**, or choose the `https` profile and press **Ctrl+F5**.

### Pages

- `/` (Home): hero and services
- `/Home/Contact`: contact form, with server-side validation and anti-forgery protection
- `/Home/ThankYou`: shown after a successful submission

### Check the saved enquiries

Each submission is stored in the `Enquiries` table of `AgencySite/agency.db`. Open it with a tool such as [DB Browser for SQLite](https://sqlitebrowser.org/), or with the SQLite extension in VS Code.

### Change the database

The connection string is in `AgencySite/appsettings.json`:

```json
"DefaultConnection": "Data Source=agency.db"
```

The database is created with `EnsureCreated()` in `Program.cs`. This is fine for learning and small projects. If you change the `Enquiry` model later, delete `agency.db` or move to EF Core migrations.

### Build and publish

```bash
cd AgencySite
dotnet build
dotnet publish -c Release -o ./publish
```

The `publish` folder contains the files to deploy. Many hosts (such as Azure App Service, Render or Railway) can run a .NET app; check the host's guide for .NET. The `publish` folder and `*.db` files are listed in `AgencySite/.gitignore` and are not committed.

### Troubleshooting

- **`dotnet` is not recognised:** install the .NET 10 SDK and open a new terminal.
- **Port already in use:** stop the other app, or set another port with `dotnet run --urls http://localhost:5050`.
- **Database errors after changing the model:** delete `AgencySite/agency.db` and run again (this deletes saved enquiries).

The static one-page site in the root folder is separate and is not connected to the .NET app. To use the .NET contact form from the static site, you would need to add an API endpoint and CORS settings.

