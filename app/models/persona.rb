# frozen_string_literal: true

class Persona < ApplicationRecord
  belongs_to :scenario

  validates :name, presence: true
end
