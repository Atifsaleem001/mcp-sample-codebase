def process_data(a, b, c, d, e, f):
    result = 0
    for i in range(10):
        if i % 2 == 0:
            for j in range(5):
                if j > 2:
                    for k in range(3):
                        result += a + b + c
    return result
