let
    Raw = Binary.Decompress(Binary.FromText("H4sIAAAAAAACAwtKTc/Mz1PwTq3UCQIzuQx1/PKLSjK4jHSC80uBtLGOa2JxCZeJTngqkAIADUHW4jAAAAA=", BinaryEncoding.Base64), Compression.GZip),
    CSV = Csv.Document(Raw, [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),
    Headers = Table.PromoteHeaders(CSV, [PromoteAllScalars=true]),
    Typed = Table.TransformColumnTypes(Headers, {{"Region Key", Int64.Type}, {"Region", type text}}, "en-US")
in
    Typed
