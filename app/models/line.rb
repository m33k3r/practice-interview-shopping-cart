class Line < ApplicationRecord
  validates :quantity, inclusion: { in: 1..20 }
  validates :price_cents, numericality: { greater_than: 0 }
end
