<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Register - ZOOMEX</title>
    <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>
    <div class="form-container">
        <div class="form-card">
            <div class="form-title">
                <div style="color: var(--accent-cyan); font-size: 2rem; margin-bottom: 0.5rem;">ZOOMEX</div>
                <div>Create Your Account</div>
            </div>

            <form id="registerForm">
                <div class="form-group">
                    <label class="form-label">Username</label>
                    <input type="text" name="username" class="form-input" placeholder="Choose a username" required>
                </div>

                <div class="form-group">
                    <label class="form-label">Email</label>
                    <input type="email" name="email" class="form-input" placeholder="Enter your email" required>
                </div>

                <div class="form-group">
                    <label class="form-label">Password</label>
                    <input type="password" name="password" class="form-input" placeholder="Create a password" required minlength="6">
                </div>

                <div id="errorMessage" class="form-error" style="display: none;"></div>

                <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 1rem;">
                    Register
                </button>
            </form>

            <div class="form-footer">
                Already have an account? <a href="/login">Login here</a>
            </div>
        </div>
    </div>

    <script src="/assets/js/auth.js"></script>
</body>
</html>
