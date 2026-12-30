using AgencySite.Data;
using AgencySite.Models;
using Microsoft.AspNetCore.Mvc;

namespace AgencySite.Controllers;

public class HomeController(AppDbContext db) : Controller
{
    public IActionResult Index()
    {
        ViewData["Title"] = "Home";
        return View();
    }

    [HttpGet]
    public IActionResult Contact()
    {
        ViewData["Title"] = "Contact";
        return View(new Enquiry());
    }

    [HttpPost]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Contact([Bind("Name,Email,Phone,Message")] Enquiry enquiry)
    {
        if (!ModelState.IsValid)
        {
            ViewData["Title"] = "Contact";
            return View(enquiry);
        }

        db.Enquiries.Add(enquiry);
        await db.SaveChangesAsync();

        return RedirectToAction(nameof(ThankYou));
    }

    public IActionResult ThankYou()
    {
        ViewData["Title"] = "Thank you";
        return View();
    }
}
