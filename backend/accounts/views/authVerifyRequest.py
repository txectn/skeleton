# from rest_framework.response import Response
# from rest_framework.views import APIView
# from rest_framework.permissions import IsAuthenticated

# class AuthVerifyRequestView(APIView):
#     permission_classes = (IsAuthenticated,)
#     def get(self, request):
#         return Response({"success": True})












from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.authentication import JWTAuthentication
from rest_framework_simplejwt.exceptions import InvalidToken, TokenError

class AuthVerifyRequestView(APIView):
    permission_classes = (AllowAny,)
    authentication_classes = ()  # Prevent DRF from raising 401 before get() runs

    def get(self, request):
        auth_header = request.headers.get("Authorization", "")
        if not auth_header.startswith("Bearer "):
            return Response(
                {"authenticated": False, "detail": "No token provided"},
                status=status.HTTP_401_UNAUTHORIZED,
            )

        raw_token = auth_header.split(" ", 1)[1]
        jwt_auth = JWTAuthentication()

        try:
            validated_token = jwt_auth.get_validated_token(raw_token)
            user = jwt_auth.get_user(validated_token)
            return Response(
                {
                    "authenticated": True,
                },
                status=status.HTTP_200_OK,
            )
        except (InvalidToken, TokenError):
            return Response(
                {"authenticated": False, "detail": "Token is invalid or expired"},
                # status=status.HTTP_401_UNAUTHORIZED,
                status=status.HTTP_200_OK,
            )