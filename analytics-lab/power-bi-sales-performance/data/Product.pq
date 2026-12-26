let
    Raw = Binary.Decompress(Binary.FromText("H4sIAAAAAAACAwsoyk8pTS5R8E6t1HFOLElNzy+q5DLUcc1JTS4pys/LTC7mMtLxyM9NVVBT8Mksy8xL5zLWcUxOTi0uzi/KTC3mAgBbXCTwQQAAAA==", BinaryEncoding.Base64), Compression.GZip),
    CSV = Csv.Document(Raw, [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),
    Headers = Table.PromoteHeaders(CSV, [PromoteAllScalars=true]),
    Typed = Table.TransformColumnTypes(Headers, {{"Product Key", Int64.Type}, {"Category", type text}}, "en-US")
in
    Typed
