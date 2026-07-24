from rest_framework.response import Response


def success_response(
    message,
    data=None,
    status=200
):

    return Response(
        {
            "success": True,
            "message": message,
            "data": data,
        },
        status=status,
    )


def error_response(
    message,
    status=400
):

    return Response(
        {
            "success": False,
            "message": message,
        },
        status=status,
    )