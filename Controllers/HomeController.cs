using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Mission_5.Models;

namespace Mission_5.Controllers;

public class HomeController : Controller
{
    public IActionResult Index()
    {
        return View();
    }

    public IActionResult Privacy()
    {
        return View();
    }

    /// <summary>
    /// Displays the tutoring calculator view for hourly rate calculation.
    /// </summary>
    public IActionResult Calculator()
    {
        return View();
    }

    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}