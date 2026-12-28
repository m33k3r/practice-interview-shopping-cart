if Rails.env.development? && Line.none?
  Line.create!(product: "Canvas tote", price_cents: 2400, quantity: 1)
  Line.create!(product: "Enamel pin", price_cents: 650, quantity: 2)
  Line.create!(product: "Camp mug", price_cents: 1800, quantity: 1)
end
