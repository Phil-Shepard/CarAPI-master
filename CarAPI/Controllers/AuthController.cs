using CarAPI.DTOs;
using CarAPI.Services;
using Microsoft.AspNetCore.Mvc;

namespace CarAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly AuthService _authService;

    public AuthController(AuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("Register")]
    public async Task<ActionResult<AuthResponseDto>> Register([FromBody] UserDataDto userData)
    {
        try
        {
            var response = await _authService.RegisterAsync(userData);
            return CreatedAtAction(nameof(Register), response);
        }
        catch (ArgumentException ex)
        {
            // Переводим сообщения на русский для лучшего UX
            var message = ex.Message switch
            {
                "User with this login already exists" => "Пользователь с таким логином уже существует",
                _ => ex.Message
            };
            return BadRequest(message);
        }
    }

    [HttpPost("Login")]
    public async Task<ActionResult<AuthResponseDto>> Login([FromBody] UserDataDto userData)
    {
        try
        {
            var response = await _authService.LoginAsync(userData);
            return Ok(response);
        }
        catch (ArgumentException ex)
        {
            // Переводим сообщения на русский для лучшего UX
            var message = ex.Message switch
            {
                "Invalid login or password" => "Неверный логин или пароль",
                "User is not verified" => "Пользователь не верифицирован. Используйте /api/Auth/VerifyAll для верификации",
                _ => ex.Message
            };
            return BadRequest(message);
        }
    }

    [HttpPost("VerifyAll")]
    public async Task<IActionResult> VerifyAllUsers()
    {
        try
        {
            await _authService.VerifyAllUsersAsync();
            return Ok(new { message = "All users have been verified" });
        }
        catch (Exception ex)
        {
            return BadRequest(ex.Message);
        }
    }
}