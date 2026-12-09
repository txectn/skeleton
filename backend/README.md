
# Backend API Documentation

The backend is organized into **18 Django applications**, each responsible for a specific area of the system and its own API endpoints. Here each app's documentation is provided.

## 1. Accounts

- **Name:** `accounts`

### 1.1. Authentication

- **Endpoint:** `/api/auth/`
- **Providers:** Google, Facebook, Clerk (Email OTP).
- **HTTP Method:** `POST`

#### Request Data Format

**Headers:**

```http
Authorization: Bearer <provider_token>
Content-Type: application/json
```

**Bearer provider_token:** Google authorization code, Facebook authorization code, Clerk session token.

**Request Body:**

```json
{
    "provider": "google or facebook or clerk",
    "device": {
        "device": "<device_platform>",
        "browser": "<browser_user_agent>",
        "operating_system": "<operating_system>"
    }
}
```

#### Request Fields

| Field | Type | Description |
|---|---|---|
| `provider` | String | Authentication provider: `google`, `facebook`, `clerk`. |
| `device` | Object | Contains device information. |
| `device.device` | String | Device type or platform. |
| `device.browser` | String | Browser user-agent string. |
| `device.operating_system` | String | Operating system information. |

#### Response

On successful authentication, the backend returns authentication tokens and user information.

```json
{
    "tokens": {
        "access": "<access_token>",
        "refresh": "<refresh_token>"
    },
    "email": "<user_email>",
    "first_name": "<first_name>",
    "last_name": "<last_name>",
    "new_user": false
}
```

#### Response Fields

| Field | Type | Description |
|---|---|---|
| `tokens` | Object | Contains authentication tokens. |
| `tokens.access` | String | JWT access token. |
| `tokens.refresh` | String | JWT refresh token. |
| `email` | String | Authenticated user's email address. |
| `first_name` | String | User's first name. |
| `last_name` | String | User's last name. |
| `new_user` | Boolean | Indicates whether the user was newly registered. |


#### Testing Instructions

For testing purposes, open the following files:

- `backend/accounts/services/clerk_verification.py`
- `backend/accounts/services/google.py`
- `backend/accounts/services/facebook.py`

In each file:

1. Comment out the main authentication code.
2. Uncomment the temporary test code.
3. Run the authentication API request using the test credentials. For bearer token use `xxx`.

**Important:** Restore the main authentication code and comment out the test code before deploying to production.


---

### 1.2. Refresh Token

- **Endpoint:** `/api/refresh/`
- **HTTP Method:** `POST`

#### Request Data Format

**Headers:**

```http
Content-Type: application/json
```

**Request Body:**

```json
{
    "refresh": "<refresh_token>"
}
```

#### Request Fields

| Field | Type | Description |
|---|---|---|
| `refresh` | String | Refresh token to be used for generating new access and refresh tokens. |

#### Response

On successful token refresh, the backend returns a new access token.

```json
{
    "access": "<new_access_token>"
}
```

#### Response Fields

| Field | Type | Description |
|---|---|---|
| `access` | String | New JWT access token. |
