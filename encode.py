import base64


# =================================
# CONFIGURATION
# =================================

choice = "encode"  # "encode" or "decode"

password = "34345245345"

paragraph = """
# Health Problems

- I experience a pulling or tight sensation around my navel.
- I sometimes experience pain in the kidney area.
- I have difficulty breathing.
- I experience a runny or blocked nose, and sometimes I also develop what feels like a dry cough.
- I experience nausea at night if I masturbate.

## Additional Notes

- My breathing difficulties may be related to my stomach problems, my cough, or both.
- Another doctor previously diagnosed me with asthma.

## Connection with Masturbation

- After masturbating, I experience a pulling or tight sensation around my navel.
- I also feel nauseated at night if I masturbate at night.
"""


# =================================
# ENCODE
# =================================

def encode(text, password):

    key = password.encode("utf-8")
    data = text.encode("utf-8")

    encrypted = bytes(
        b ^ key[i % len(key)]
        for i, b in enumerate(data)
    )

    return base64.urlsafe_b64encode(encrypted).decode("utf-8")


# =================================
# DECODE
# =================================

def decode(text, password):

    try:
        key = password.encode("utf-8")

        if not key:
            return "Password cannot be empty."

        data = base64.b64decode(
            text.strip(),
            altchars=b"-_",
            validate=True
        )

        decrypted = bytes(
            b ^ key[i % len(key)]
            for i, b in enumerate(data)
        )

        return decrypted.decode("utf-8")

    except Exception:
        return "Invalid encoded text or password."


# =================================
# MAIN
# =================================

if not password:
    print("Error: Password cannot be empty.")

elif choice.lower() == "encode":

    result = encode(paragraph, password)

    print("\n========== ENCODED TEXT ==========\n")
    print(result)

elif choice.lower() == "decode":

    result = decode(paragraph, password)

    print("\n========== DECODED TEXT ==========\n")
    print(result)

else:

    print("Invalid choice. Use 'encode' or 'decode'.")